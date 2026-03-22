'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiClient } from '../lib/apiClient';
import { Spinner } from '../components/common/Spinner';

interface Subject {
  id: number;
  title: string;
  description: string;
  thumbnailUrl: string;
}

export default function Home() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSubjects() {
      try {
        const { data } = await apiClient.get('/subjects');
        setSubjects(data);
      } catch (error) {
        console.error('Failed to load subjects', error);
      } finally {
        setLoading(false);
      }
    }
    fetchSubjects();
  }, []);

  const fallbackCourses = [
    {
      id: "java-masterclass",
      title: 'Java Masterclass',
      description: 'Learn Java from scratch to advanced.',
      price: 'Free',
    },
    {
      id: "python-beginners",
      title: 'Python for Beginners',
      description: 'Your entry into the world of Python programming.',
      price: 'Free',
    },
    {
      id: "advanced-react",
      title: 'Advanced React',
      description: 'Master React, hooks, contexts, and Next.js.',
      price: 'Free',
    },
    {
      id: "complete-html",
      title: 'Complete HTML Course',
      description: 'Build structurally sound web pages from zero.',
      price: 'Free',
    },
    {
      id: "how-to-learn-ai",
      title: 'How to Learn AI',
      description: 'Understand the basics of Artificial Intelligence easily.',
      price: 'Free',
    },
    {
      id: "fullstack-web-dev",
      title: 'Fullstack Web Development',
      description: 'Build complete apps with Node, Express, and React.',
      price: 'Free',
    },
    {
      id: "data-structures-algorithms",
      title: 'Data Structures & Algorithms',
      description: 'Master problem solving for top tech interviews.',
      price: 'Free',
    },
    {
      id: "ui-ux-design",
      title: 'UI/UX Design Masterclass',
      description: 'Learn Figma and modern web design principles.',
      price: 'Free',
    },
  ];

  const displayCourses = [...subjects];
  fallbackCourses.forEach(fallback => {
    if (!displayCourses.find(s => s.title === fallback.title)) {
      displayCourses.push(fallback as any);
    }
  });

  return (
    <div className="w-full min-h-screen bg-[#debae2] relative pt-8 pb-32">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-6">
        
        {/* Hero Section */}
        <div className="bg-[#ebd9ee] rounded-[36px] px-8 py-16 text-center shadow-sm mb-12 border border-white/20">
          <h1 className="text-[52px] md:text-[56px] font-extrabold mb-4 tracking-tight leading-[1.1]">
            <span className="text-[#5932b2] drop-shadow-sm">Welcome to </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6e41b3] to-[#e43a85] drop-shadow-sm">
              Learning Management
            </span>
            <br />
            <span className="text-[#5932b2] drop-shadow-sm">System</span>
          </h1>
          <p className="text-[#2b2d35] font-medium text-[16px] md:text-[18px] mt-4 max-w-2xl mx-auto">
            Unlock your potential with our premium video tutorials and masterclasses.
          </p>
        </div>

        {/* Courses Header Section */}
        <div className="mb-8 text-center relative px-8">
          <h2 className="text-[36px] font-black text-[#111827] mb-8 tracking-tight">
            Available Courses
          </h2>
          <div className="h-px w-[95%] mx-auto bg-slate-400/30"></div>
        </div>

        {/* Loading State or Grid */}
        {loading ? (
          <div className="flex justify-center mt-20"><Spinner className="w-12 h-12 text-[#5143ff]" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 lg:mx-20 gap-x-10 gap-y-10">
            {displayCourses.map((course: any) => (
              <div key={course.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col group border border-[#e4ddec]">
                {/* Top Half (Dark Purple Background) */}
                <div className="bg-[#411b85] h-[190px] flex items-center justify-center p-6 text-center relative">
                  {course.thumbnailUrl && <img src={course.thumbnailUrl} alt={course.title} className="absolute inset-0 w-full h-full object-cover opacity-30" />}
                  <h3 className="text-[26px] font-bold text-white tracking-wide z-10 drop-shadow-md">
                    {course.title}
                  </h3>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#2f1165] to-[#451e88] opacity-80 mix-blend-overlay pointer-events-none"></div>
                </div>
                
                {/* Bottom Half (White Content) */}
                <div className="p-8 flex-1 flex flex-col">
                  <h4 className="text-[24px] font-bold text-[#111827] mb-3">{course.title}</h4>
                  <p className="text-[#64748b] text-[15px] mb-8 flex-1 leading-relaxed">
                    {course.description}
                  </p>
                  
                  <div className="mb-6">
                    <span className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#8343ce] to-[#de3c8b]">
                      Free
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-slate-100/80 pt-6 mt-auto">
                    <Link href={`/subjects/${course.id}`} className="text-[15px] font-semibold text-[#5a48e7] hover:text-[#4338ca] transition-colors">
                      View Details →
                    </Link>
                    <Link href={`/subjects/${course.id}`} className="bg-[#8b45f7] hover:bg-[#783ae0] text-white px-6 py-3 rounded-lg text-[15px] font-bold transition-all shadow-md active:scale-95 text-center">
                      Enroll Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
