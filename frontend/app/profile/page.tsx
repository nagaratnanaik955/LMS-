'use client';
import { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { apiClient } from '../../lib/apiClient';
import { Spinner } from '../../components/common/Spinner';
import { Alert } from '../../components/common/Alert';
import Link from 'next/link';

interface SubjectProgress {
  subject: {
    id: number;
    title: string;
    description: string;
    thumbnailUrl: string;
  };
  progress: {
    total: number;
    completed: number;
    lastWatchedVideoId: number | null;
  };
}

export default function ProfilePage() {
  const { user } = useAuthStore();
  const [data, setData] = useState<SubjectProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const { data: subjects } = await apiClient.get('/subjects');
        
        const progressResults = await Promise.all(
          subjects.map(async (subj: any) => {
            const { data } = await apiClient.get(`/progress/subjects/${subj.id}`);
            return { subject: subj, progress: data };
          })
        );
        
        setData(progressResults);
      } catch (err) {
        setError('Failed to load profile data');
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, []);

  if (loading) return <Spinner className="mx-auto mt-20" />;
  if (error) return <div className="p-8"><Alert message={error} type="error" /></div>;

  return (
    <div className="max-w-4xl mx-auto p-6 lg:p-10">
      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm mb-10 flex items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-3xl font-bold">
          {user?.name?.charAt(0) || 'U'}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{user?.name}</h1>
          <p className="text-slate-500 mt-1">{user?.email}</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6 text-slate-900 border-b border-slate-200 pb-4">
        Your Progress
      </h2>
      
      <div className="space-y-6">
        {data.map(({ subject, progress }) => {
          const percentage = progress.total > 0 
            ? Math.round((progress.completed / progress.total) * 100) 
            : 0;

          return (
            <div key={subject.id} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 md:items-center">
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-bold text-slate-900 mb-2 truncate">
                  {subject.title}
                </h3>
                <div className="flex items-center justify-between text-sm text-slate-500 mb-2">
                  <span>{progress.completed} of {progress.total} lessons completed</span>
                  <span className="font-semibold text-slate-700">{percentage}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-1000 ease-out" 
                    style={{ width: `${percentage}%` }} 
                  />
                </div>
              </div>

              <div className="shrink-0 flex items-center md:flex-col md:items-end gap-3 mt-4 md:mt-0">
                <Link 
                  href={
                    progress.lastWatchedVideoId 
                      ? `/subjects/${subject.id}/video/${progress.lastWatchedVideoId}`
                      : `/subjects/${subject.id}`
                  }
                  className="inline-flex items-center justify-center px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-lg transition-colors whitespace-nowrap"
                >
                  {percentage === 100 ? 'Review Course' : percentage > 0 ? 'Continue' : 'Start Learning'}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
