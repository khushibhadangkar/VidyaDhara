'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  ArrowLeft, 
  Search, 
  Clock, 
  BarChart, 
  Bookmark, 
  CheckCircle2, 
  Award, 
  Star,
  Users,
  ExternalLink,
  Filter
} from 'lucide-react';
import { RECOMMENDED_COURSES, CourseItem, MOCK_OFFICER } from '@/data/mockData';

interface IGotResourcesScreenProps {
  onBack: () => void;
  onSelectCourse: (course: CourseItem) => void;
}

export default function IGotResourcesScreen({ onBack, onSelectCourse }: IGotResourcesScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<Set<string>>(new Set(['course-1']));

  const filters = ['All', 'Survey Design', 'Python & Computing', 'Data Quality', 'Macro Indicators'];

  const extendedCourses: CourseItem[] = [
    ...RECOMMENDED_COURSES,
    {
      id: 'course-5',
      title: 'Gross Value Added (GVA) Computation & Double Deflation',
      provider: 'iGOT',
      duration: '4 hrs',
      level: 'Advanced',
      image: '/assets/course_sampling.png',
      competency: 'Official Indicators',
      summary: 'Technical instructions on implementing double deflation for manufacturing and service sectors under SNA 2008.',
      enrolledCount: '840 officers',
      rating: 4.9,
    },
    {
      id: 'course-6',
      title: 'Urban Frame Survey (UFS) Digital Mapping with QGIS',
      provider: 'iGOT',
      duration: '3.5 hrs',
      level: 'Intermediate',
      image: '/assets/course_python.png',
      competency: 'Survey Design & Sampling',
      summary: 'Practical field training for delineating census enumeration blocks using satellite imagery and handheld GPS devices.',
      enrolledCount: '1,290 officers',
      rating: 4.8,
    },
  ];

  const handleEnroll = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setEnrolledCourseIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const filteredCourses = extendedCourses.filter((c) => {
    const matchesFilter =
      selectedFilter === 'All' ||
      (selectedFilter === 'Survey Design' && c.competency.includes('Survey')) ||
      (selectedFilter === 'Python & Computing' && c.competency.includes('Python')) ||
      (selectedFilter === 'Data Quality' && c.competency.includes('Quality')) ||
      (selectedFilter === 'Macro Indicators' && c.competency.includes('Indicator'));

    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.summary.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#264092] mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </button>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-[#111827] tracking-tight">
              iGOT Karmayogi Courses
            </h1>
            <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-[#EEF2FB] border border-[#264092]/30 text-[#264092]">
              National Repository Sync
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-sans">
            Central repository accredited by National Statistical Systems Training Academy (NSSTA) &amp; Mission Karmayogi
          </p>
        </div>

        <div className="p-3 bg-white rounded-xl border border-[#E5E7EB] shadow-xs flex items-center gap-3 self-start sm:self-auto">
          <Award className="w-5 h-5 text-[#F37023]" />
          <div className="text-left">
            <p className="text-[10px] text-[#64748B] font-semibold uppercase">Linked Karmayogi ID</p>
            <p className="text-xs font-mono font-bold text-[#264092]">{MOCK_OFFICER.karmayogiId}</p>
          </div>
        </div>
      </div>

      {/* Institutional Architecture Positioning Banner */}
      <div className="bg-[#EEF2FB]/60 rounded-2xl border border-[#264092]/20 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#264092] text-white flex items-center justify-center shrink-0 shadow-xs">
            <ExternalLink className="w-4 h-4 text-[#FFA730]" />
          </div>
          <div className="space-y-0.5">
            <h4 className="text-xs sm:text-sm font-bold text-[#1A2233]">
              VidyaDhara is your Intelligence Layer, connecting to iGOT Karmayogi
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed max-w-3xl">
              Rather than maintaining a separate LMS, VidyaDhara diagnoses statistical competency gaps across the SSS/ISS cadre and maps targeted learning pathways to accredited courses in the national iGOT catalog. All course enrollments and credits automatically synchronize with your official profile.
            </p>
          </div>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl bg-white border border-[#264092]/20 text-[#264092] whitespace-nowrap self-start sm:self-center shadow-xs">
          Automatic Credit Sync ✓
        </span>
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 no-scrollbar">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setSelectedFilter(f)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedFilter === f
                  ? 'bg-[#264092] text-white shadow-xs'
                  : 'bg-white border border-[#E6DFD3] text-[#475569] hover:bg-[#F5F2EB]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter courses &amp; manuals..."
            className="w-full pl-10 pr-4 py-2 text-xs bg-white rounded-xl border border-[#E5E7EB] focus:outline-none focus:border-[#264092] transition-colors shadow-xs"
          />
        </div>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCourses.map((course) => {
          const isEnrolled = enrolledCourseIds.has(course.id);

          return (
            <div
              key={course.id}
              onClick={() => onSelectCourse(course)}
              className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                {/* Thumbnail Image */}
                <div className="relative w-full h-36 overflow-hidden bg-[#EAE5DA]">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded font-bold uppercase tracking-wider bg-[#264092] text-white text-[10px] shadow-xs">
                      iGOT Karmayogi
                    </span>
                    {course.igotCourseId && (
                      <span className="px-2 py-1 rounded font-mono font-bold bg-white/95 backdrop-blur-xs text-[#1A2233] text-[10px] shadow-xs">
                        {course.igotCourseId}
                      </span>
                    )}
                  </div>
                  {course.karmaPoints && (
                    <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full font-bold bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/25 text-[10px] shadow-xs">
                      +{course.karmaPoints} Karma Points
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-[#264092]">{course.competency}</span>
                      {course.mappedCompetencyLevel && (
                        <span className="text-[9px] bg-[#EEF2FB] text-[#264092] px-1.5 py-0.5 rounded font-bold">
                          {course.mappedCompetencyLevel}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-[#FFA730]">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="font-bold text-[#111827]">{course.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#264092] transition-colors leading-snug line-clamp-2 font-editorial">
                    {course.title}
                  </h3>

                  <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed">
                    {course.summary}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-4 pt-3 border-t border-[#F1F5F9] flex items-center justify-between">
                <div className="flex items-center gap-3 text-[11px] text-[#64748B]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#94A3B8]" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <BarChart className="w-3 h-3 text-[#94A3B8]" />
                    {course.level}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleEnroll(e, course.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isEnrolled
                      ? 'bg-[#EEF2FB] text-[#264092] border border-[#264092]/30'
                      : 'bg-[#F37023] hover:bg-[#E05D10] text-white shadow-xs'
                  }`}
                >
                  {isEnrolled ? 'Enrolled ✓' : 'Enroll Now'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
