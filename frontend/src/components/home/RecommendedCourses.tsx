'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Clock, BarChart, Bookmark, ArrowRight, ExternalLink } from 'lucide-react';
import { RECOMMENDED_COURSES, CourseItem, getIgotCourseUrl } from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';
import { useIgot } from '@/context/IgotContext';

interface RecommendedCoursesProps {
  onViewAll: () => void;
  onSelectCourse: (course: CourseItem) => void;
}

export default function RecommendedCourses({ onViewAll, onSelectCourse }: RecommendedCoursesProps) {
  const { t } = useLanguage();
  const { courses } = useIgot();
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());

  const toggleBookmark = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const displayCourses: CourseItem[] = courses && courses.length > 0 
    ? courses.slice(0, 4).map(c => ({
        id: c.identifier,
        title: c.name,
        description: c.description || 'Recommended Course',
        summary: c.description || 'Recommended Course',
        provider: "iGOT Karmayogi",
        duration: "2h 30m", // Mock duration as it's not provided
        level: "Intermediate",
        image: c.appIcon || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400&h=250",
        competency: "General",
        enrolledCount: "1,000+ officers",
        rating: 4.8,
        igotCourseId: c.identifier,
        igotCourseUrl: getIgotCourseUrl(c.identifier)
      }))
    : RECOMMENDED_COURSES;

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-editorial hover:shadow-editorial-hover transition-all duration-300">
      {/* Header with View All Link */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-[#1A2233] tracking-tight font-editorial">
            {t.recommendedCoursesTitle}
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5 font-sans">
            Courses picked for your learning goals.
          </p>
        </div>
        <button
          onClick={onViewAll}
          className="group inline-flex items-center gap-1 text-xs font-semibold text-[#1A2233] hover:text-[#F37023] transition-colors"
        >
          <span>View All</span>
          <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1 text-[#64748B] group-hover:text-[#F37023]" />
        </button>
      </div>

      {/* Grid of 4 Course Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {displayCourses.map((course) => {
          const isSaved = bookmarkedIds.has(course.id);
          const igotUrl = course.igotCourseUrl || getIgotCourseUrl(course.id || course.title);

          return (
            <div
              key={course.id}
              onClick={() => onSelectCourse(course)}
              className="group bg-[#F5F2EB]/70 hover:bg-[#F5F2EB] rounded-xl border border-[#E6DFD3] overflow-hidden flex flex-col justify-between transition-all duration-200 cursor-pointer hover:border-[#264092]/40"
            >
              {/* Thumbnail Image */}
              <div className="relative w-full h-24 overflow-hidden bg-[#EEF2FB]">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Body */}
              <div className="p-3 flex-1 flex flex-col justify-between">
                <h4 className="text-xs font-semibold text-[#1A2233] group-hover:text-[#264092] transition-colors line-clamp-2 leading-snug">
                  {course.title}
                </h4>

                {/* Metadata Tags */}
                <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between text-[10px] text-[#64748B]">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded font-bold uppercase tracking-wider bg-[#EEF2FB] text-[#264092] border border-[#264092]/15 text-[9px]">
                      {course.provider}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#94A3B8]" />
                      {course.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <a
                      href={igotUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1 text-[#94A3B8] hover:text-[#F37023] transition-colors"
                      title="Open on official iGOT Karmayogi portal"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={(e) => toggleBookmark(e, course.id)}
                      className="p-1 text-[#94A3B8] hover:text-[#F37023] transition-colors"
                      title={isSaved ? 'Remove Bookmark' : 'Bookmark Course'}
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${
                          isSaved ? 'fill-[#F37023] text-[#F37023]' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
