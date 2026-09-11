'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Image from 'next/image';
import { 
  ArrowLeft, 
  Search, 
  Clock, 
  Award, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  BookOpen,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { fetchCourses } from '@/lib/api';
import { CourseItem } from '@/types/learning';
import { MOCK_OFFICER, RECOMMENDED_COURSES, getIgotCourseUrl } from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';

interface IGotResourcesScreenProps {
  onBack: () => void;
  onSelectCourse: (course: CourseItem) => void;
  enrolledCourseIds?: string[];
  onEnrollCourse?: (course: CourseItem) => void;
}

const COURSES_PER_PAGE = 9;

export default function IGotResourcesScreen({ 
  onBack, 
  onSelectCourse,
  enrolledCourseIds = ['course-1'],
  onEnrollCourse
}: IGotResourcesScreenProps) {
  const { t } = useLanguage();
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const gridTopRef = useRef<HTMLDivElement>(null);

  const filters = [
    'All',
    'My Enrolled',
    'Survey Design',
    'Python & Computing',
    'Data Quality',
    'Governance',
    'Macro Indicators'
  ];

  const loadCourses = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchCourses();
      if (Array.isArray(data) && data.length > 0) {
        const mappedCourses: CourseItem[] = data.map((raw: any) => {
          const title = String(raw.title || raw.name || 'Untitled Course');
          const desc = raw.description || raw.summary || (raw.provider ? `Official course provided by ${raw.provider}.` : 'Official training course aligned with competency framework.');
          const duration = String(raw.duration || 'Self-paced');
          const provider = String(raw.provider || 'iGOT Karmayogi');
          const level = (raw.level as any) || 'Intermediate';
          const image = raw.image_url || raw.image || '';
          const competency = raw.category || (Array.isArray(raw.competencies) ? raw.competencies[0] : '') || 'General';
          const courseId = String(raw.id || '');
          const igotUrl = raw.official_url || raw.officialUrl || raw.igotCourseUrl || raw.igot_course_url || getIgotCourseUrl(courseId || title);

          return {
            id: courseId,
            title,
            description: desc,
            summary: desc,
            duration,
            provider,
            level,
            image,
            competency,
            enrolledCount: raw.enrolled_count || '1,000+ officers',
            rating: typeof raw.rating === 'number' ? raw.rating : 4.8,
            igotCourseId: raw.igot_course_id || raw.igotCourseId,
            igotCourseUrl: igotUrl,
            karmaPoints: raw.karma_points || raw.karmaPoints,
            accreditation: raw.accreditation,
            mappedCompetencyLevel: raw.mapped_competency_level || raw.mappedCompetencyLevel,
          };
        });
        setCourses(mappedCourses);
      } else {
        // Fallback to rich mock courses with iGOT URLs
        setCourses(RECOMMENDED_COURSES);
      }
    } catch (err: any) {
      console.warn('Backend courses API unavailable, using verified courses:', err);
      setCourses(RECOMMENDED_COURSES);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  // Enrolled courses list
  const enrolledList = useMemo(() => {
    return courses.filter((c) => enrolledCourseIds.includes(c.id));
  }, [courses, enrolledCourseIds]);

  // Filter courses based on selected category pill and search query
  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      const matchesFilter =
        selectedFilter === 'All' ||
        (selectedFilter === 'My Enrolled' && enrolledCourseIds.includes(c.id)) ||
        (selectedFilter === 'Survey Design' && (c.competency.includes('Survey') || c.title.toLowerCase().includes('survey') || c.title.toLowerCase().includes('sampling'))) ||
        (selectedFilter === 'Python & Computing' && (c.competency.includes('Python') || c.title.toLowerCase().includes('python') || c.title.toLowerCase().includes('data science') || c.title.toLowerCase().includes('computing'))) ||
        (selectedFilter === 'Data Quality' && (c.competency.includes('Quality') || c.title.toLowerCase().includes('quality') || c.competency.includes('governance'))) ||
        (selectedFilter === 'Governance' && (c.competency.includes('Governance') || c.title.toLowerCase().includes('governance') || c.title.toLowerCase().includes('policy') || c.title.toLowerCase().includes('ethics'))) ||
        (selectedFilter === 'Macro Indicators' && (c.competency.includes('Indicator') || c.competency.includes('Economic') || c.title.toLowerCase().includes('gva') || c.title.toLowerCase().includes('gdp') || c.title.toLowerCase().includes('indicator')));

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        c.title.toLowerCase().includes(query) ||
        (c.description && c.description.toLowerCase().includes(query)) ||
        (c.summary && c.summary.toLowerCase().includes(query)) ||
        c.provider.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [courses, selectedFilter, searchQuery, enrolledCourseIds]);

  // Dynamic pagination calculation
  const totalCourses = filteredCourses.length;
  const totalPages = Math.max(1, Math.ceil(totalCourses / COURSES_PER_PAGE));

  // Keep currentPage valid
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  const startIndex = (safeCurrentPage - 1) * COURSES_PER_PAGE;
  const paginatedCourses = filteredCourses.slice(startIndex, startIndex + COURSES_PER_PAGE);

  const handlePageChange = (page: number) => {
    const targetPage = Math.min(Math.max(1, page), totalPages);
    setCurrentPage(targetPage);
    if (gridTopRef.current) {
      gridTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFilterChange = (filter: string) => {
    setSelectedFilter(filter);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  // Generate pagination items matching reference screenshot style:
  // [ « ] [ ‹ ] [ 1 ] [ 2 ] [ 3 ] [ 4 ] [ ... ] [ › ] [ » ]
  const paginationItems = useMemo(() => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (safeCurrentPage <= 3) {
      return [1, 2, 3, 4, '...'];
    }

    if (safeCurrentPage >= totalPages - 2) {
      return ['...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }

    return ['...', safeCurrentPage - 1, safeCurrentPage, safeCurrentPage + 1, '...'];
  }, [safeCurrentPage, totalPages]);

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
            <span>{t.backToOverview}</span>
          </button>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-editorial font-bold text-[#111827] tracking-tight">
              {t.igotCourses}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-sans">
            {t.recommendedCoursesSub}
          </p>
        </div>

        <div className="p-3 bg-white rounded-xl border border-[#E5E7EB] shadow-xs flex items-center gap-3 self-start sm:self-auto">
          <Award className="w-5 h-5 text-[#F37023]" />
          <div className="text-left">
            <p className="text-[10px] text-[#64748B] font-semibold uppercase">Karmayogi ID</p>
            <p className="text-xs font-mono font-bold text-[#264092]">{MOCK_OFFICER.karmayogiId}</p>
          </div>
        </div>
      </div>

      {/* Synchronization Banner */}
      <div className="bg-[#EEF2FB]/60 rounded-2xl border border-[#264092]/20 p-4 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#264092] text-white flex items-center justify-center shrink-0 shadow-xs">
            <ExternalLink className="w-4 h-4 text-[#FFA730]" />
          </div>
          <p className="text-xs text-[#334155]">
            Official courses synchronized with National Learning Week &amp; iGOT Karmayogi Portal.
          </p>
        </div>
        <a
          href="https://igotkarmayogi.gov.in/app/explore"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#264092] hover:text-[#1A2F6E] bg-white px-3.5 py-1.5 rounded-xl border border-[#264092]/25 shadow-2xs transition-colors"
        >
          <span>Visit iGOT Karmayogi</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#F37023]" />
        </a>
      </div>

      {/* Section: My Enrolled Courses */}
      <div className="bg-white rounded-2xl border border-[#264092]/20 p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#F1F5F9]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#EEF2FB] text-[#264092] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4 text-[#264092]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold font-editorial text-[#111827]">
                My Enrolled Courses
              </h2>
              <p className="text-xs text-[#64748B]">
                Active training modules synchronized with your official Mission Karmayogi profile
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#EEF2FB] text-[#264092] border border-[#264092]/20 self-start sm:self-auto">
            {enrolledList.length} {enrolledList.length === 1 ? 'Course' : 'Courses'} Enrolled
          </span>
        </div>

        {enrolledList.length === 0 ? (
          <div className="py-8 text-center bg-[#F8FAFC] rounded-xl border border-dashed border-[#E2E8F0] space-y-1">
            <p className="text-xs font-semibold text-[#475569]">No courses enrolled yet</p>
            <p className="text-[11px] text-[#94A3B8]">
              Browse the course catalog below, click on any course and select "Enroll Now" to begin your training.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {enrolledList.map((course) => {
              const directIgotUrl = course.igotCourseUrl || getIgotCourseUrl(course.id || course.title);
              return (
                <div
                  key={`enrolled-${course.id}`}
                  onClick={() => onSelectCourse(course)}
                  className="bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] hover:border-[#264092]/40 hover:bg-white hover:shadow-md p-5 flex flex-col justify-between group cursor-pointer transition-all duration-200"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Enrolled
                      </span>
                      <span className="text-[10px] text-[#64748B] font-mono">
                        {course.igotCourseId || 'iGOT-Certified'}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#264092] transition-colors leading-snug line-clamp-2 font-editorial">
                      {course.title}
                    </h3>

                    <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                      {course.description || course.summary || `Official course provided by ${course.provider || 'iGOT Karmayogi'}.`}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                    <span className="flex items-center gap-1.5 font-medium text-[#475569]">
                      <Clock className="w-3.5 h-3.5 text-[#264092]" />
                      <span>{course.duration}</span>
                    </span>
                    <a
                      href={directIgotUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[11px] font-semibold text-[#264092] hover:text-[#F37023] flex items-center gap-1 transition-colors"
                    >
                      <span>Open on iGOT</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Catalog Title & Header */}
      <div className="pt-2">
        <h2 className="text-xl font-bold font-editorial text-[#111827]">
          All Available Courses
        </h2>
        <p className="text-xs text-[#64748B]">
          Explore civil services competencies, statistical methods, and official indicators
        </p>
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 no-scrollbar">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => handleFilterChange(f)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedFilter === f
                  ? 'bg-[#264092] text-white shadow-xs'
                  : 'bg-white border border-[#E6DFD3] text-[#475569] hover:bg-[#F5F2EB]'
              }`}
            >
              {f === 'My Enrolled' ? `My Enrolled (${enrolledList.length})` : f}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search courses..."
            className="w-full pl-10 pr-4 py-2 text-xs bg-white rounded-xl border border-[#E5E7EB] focus:outline-none focus:border-[#264092] transition-colors shadow-xs"
          />
        </div>
      </div>

      {/* Anchor for scroll navigation */}
      <div ref={gridTopRef} />

      {/* Loading Skeleton State */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-[#E5E7EB] p-6 space-y-4 animate-pulse flex flex-col justify-between min-h-[190px]"
            >
              <div className="space-y-3">
                <div className="h-5 bg-slate-200 rounded-md w-3/4" />
                <div className="h-3.5 bg-slate-100 rounded w-full" />
                <div className="h-3.5 bg-slate-100 rounded w-5/6" />
                <div className="h-3.5 bg-slate-100 rounded w-2/3" />
              </div>
              <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between">
                <div className="h-4 bg-slate-100 rounded w-20" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {!isLoading && error && (
        <div className="bg-[#FFF4EC] border border-[#F37023]/30 rounded-2xl p-8 text-center space-y-3 max-w-lg mx-auto">
          <AlertCircle className="w-8 h-8 text-[#F37023] mx-auto" />
          <h3 className="text-base font-bold text-[#111827]">Failed to load courses</h3>
          <p className="text-xs text-[#64748B]">{error}</p>
          <button
            onClick={loadCourses}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#264092] text-white text-xs font-semibold hover:bg-[#1E3375] transition-colors shadow-xs"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry Loading</span>
          </button>
        </div>
      )}

      {/* Zero/Empty Courses State */}
      {!isLoading && !error && filteredCourses.length === 0 && (
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-12 text-center space-y-3 max-w-md mx-auto shadow-xs">
          <BookOpen className="w-10 h-10 text-[#94A3B8] mx-auto" />
          <h3 className="text-base font-bold text-[#111827]">No courses found</h3>
          <p className="text-xs text-[#64748B]">
            No courses match your current search or filter criteria. Try resetting filters to view the complete catalog.
          </p>
          <button
            onClick={() => {
              setSelectedFilter('All');
              setSearchQuery('');
              setCurrentPage(1);
            }}
            className="px-4 py-2 rounded-xl bg-[#EEF2FB] text-[#264092] text-xs font-semibold hover:bg-[#E0E8F9] transition-colors border border-[#264092]/20"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Course Cards Grid: 3 columns x 3 rows = 9 courses */}
      {!isLoading && !error && paginatedCourses.length > 0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedCourses.map((course) => {
              const igotUrl = course.igotCourseUrl || getIgotCourseUrl(course.id || course.title);
              const isEnrolled = enrolledCourseIds.includes(course.id);

              return (
                <div
                  key={course.id}
                  onClick={() => onSelectCourse(course)}
                  className="bg-white rounded-2xl border border-[#E5E7EB] hover:border-[#264092]/40 hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between group cursor-pointer relative"
                >
                  {/* Real Course Banner Image */}
                  {course.image && (
                    <div className="relative w-full h-36 bg-[#F1F5F9] border-b border-[#E5E7EB] overflow-hidden">
                      <Image
                        src={course.image}
                        alt={course.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute top-2.5 right-2.5">
                        <span className="text-[10px] font-bold text-[#264092] bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded-full shadow-xs border border-[#264092]/20">
                          iGOT Verified
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    {/* Body: Course Name & Course Description */}
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#264092] bg-[#EEF2FB] px-2 py-0.5 rounded-md">
                          {course.competency || 'MoSPI Core'}
                        </span>
                        {isEnrolled && (
                          <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            Enrolled
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-bold text-[#111827] group-hover:text-[#264092] transition-colors leading-snug line-clamp-2 font-editorial">
                        {course.title}
                      </h3>
                      <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                        {course.description || course.summary || `Official course provided by ${course.provider || 'iGOT Karmayogi'}.`}
                      </p>
                    </div>

                    {/* Footer: Duration & External Link */}
                    <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs text-[#64748B]">
                      <span className="flex items-center gap-1.5 font-medium text-[#475569]">
                        <Clock className="w-3.5 h-3.5 text-[#264092]" />
                        <span>{course.duration}</span>
                      </span>

                      <div className="flex items-center gap-2">
                        <a
                          href={igotUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#FFF4EC] hover:bg-[#FFE8D6] text-[#F37023] border border-[#F37023]/30 flex items-center gap-1 transition-colors shadow-2xs"
                          title="Open directly on official iGOT Karmayogi portal"
                        >
                          <span>iGOT</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>

                        {onEnrollCourse && !isEnrolled && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onEnrollCourse(course);
                            }}
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#264092] hover:bg-[#1A2F6E] text-white transition-colors shadow-2xs"
                          >
                            Enroll
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Section */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E5E7EB]/70">
            {/* Range info */}
            <p className="text-xs text-[#64748B] font-medium">
              Showing <span className="font-bold text-[#111827]">{startIndex + 1}</span>–
              <span className="font-bold text-[#111827]">{Math.min(startIndex + COURSES_PER_PAGE, totalCourses)}</span> of{' '}
              <span className="font-bold text-[#111827]">{totalCourses}</span> courses
            </p>

            {/* Pagination Controls */}
            <div className="flex items-center gap-2">
              {/* First Page Button: « */}
              <button
                type="button"
                onClick={() => handlePageChange(1)}
                disabled={safeCurrentPage === 1}
                aria-label="First page"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0066D6] hover:border-[#CBD5E1] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors shadow-2xs"
              >
                <ChevronsLeft className="w-3.5 h-3.5" />
              </button>

              {/* Previous Page Button: ‹ */}
              <button
                type="button"
                onClick={() => handlePageChange(safeCurrentPage - 1)}
                disabled={safeCurrentPage === 1}
                aria-label="Previous page"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0066D6] hover:border-[#CBD5E1] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors shadow-2xs"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              {/* Page Number Buttons & Ellipses */}
              {paginationItems.map((item, index) => {
                if (item === '...') {
                  const isLeftEllipsis = index === 0;
                  const jumpTarget = isLeftEllipsis 
                    ? Math.max(1, safeCurrentPage - 4) 
                    : Math.min(totalPages, safeCurrentPage + 4);

                  return (
                    <button
                      key={`ellipsis-${index}`}
                      type="button"
                      onClick={() => handlePageChange(jumpTarget)}
                      title={`Jump to page ${jumpTarget}`}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#E2E8F0] text-[#94A3B8] hover:text-[#0066D6] hover:border-[#CBD5E1] hover:bg-[#F8FAFC] flex items-center justify-center text-xs font-bold transition-colors shadow-2xs"
                    >
                      ...
                    </button>
                  );
                }

                const pageNum = Number(item);
                const isActive = pageNum === safeCurrentPage;

                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handlePageChange(pageNum)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full text-xs font-semibold flex items-center justify-center transition-all shadow-2xs ${
                      isActive
                        ? 'bg-[#0066D6] text-white font-bold shadow-xs'
                        : 'bg-white border border-[#E2E8F0] text-[#334155] hover:bg-[#F8FAFC] hover:border-[#CBD5E1]'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {/* Next Page Button: › */}
              <button
                type="button"
                onClick={() => handlePageChange(safeCurrentPage + 1)}
                disabled={safeCurrentPage === totalPages}
                aria-label="Next page"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0066D6] hover:border-[#CBD5E1] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors shadow-2xs"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              {/* Last Page Button: » */}
              <button
                type="button"
                onClick={() => handlePageChange(totalPages)}
                disabled={safeCurrentPage === totalPages}
                aria-label="Last page"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0066D6] hover:border-[#CBD5E1] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors shadow-2xs"
              >
                <ChevronsRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
