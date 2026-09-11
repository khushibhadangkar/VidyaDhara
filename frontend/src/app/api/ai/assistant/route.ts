import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const query: string = (body.query || '').trim();

    if (!query) {
      return NextResponse.json({
        success: false,
        error: 'Query string is required.',
      }, { status: 400 });
    }

    const lower = query.toLowerCase();
    let responseText = '';
    let suggestedCourses: { id: string; title: string; duration: string }[] = [];

    if (lower.includes('sample') || lower.includes('cluster') || lower.includes('deff')) {
      responseText = `In official sample surveys (such as PLFS and HCES), clustering increases sampling variance whenever intra-class correlation (rho) > 0. The Kish Design Effect formula DEFF = 1 + (b - 1)rho shows that reducing cluster size (b) while increasing the number of clusters (FSUs) minimizes variance for a fixed survey budget.`;
      suggestedCourses = [
        { id: 'course-1', title: 'Sampling Techniques for Official Statistics', duration: '2.5 hrs' },
        { id: 'course-3', title: 'Data Quality Frameworks in NSS', duration: '2 hrs' }
      ];
    } else if (lower.includes('cpi') || lower.includes('inflation') || lower.includes('price')) {
      responseText = `MoSPI compiles the Consumer Price Index (CPI) with base year 2012=100. For missing price quotations during seasonal non-availability, standard guidelines mandate imputing prices using the average price change observed in the same sub-group in adjacent markets, avoiding distortion from arbitrary carry-forward.`;
      suggestedCourses = [
        { id: 'course-cpi', title: 'Consumer Price Index Compilation Protocols', duration: '2 hrs' }
      ];
    } else if (lower.includes('confidentiality') || lower.includes('nqaf') || lower.includes('suppression')) {
      responseText = `Under the United Nations National Quality Assurance Framework (UN-NQAF) Principle 4 and the Collection of Statistics Act, microdata must safeguard respondent privacy. Standard threshold rules require suppressing tabular cells with fewer than 3 reporting sample units (n < 3), along with secondary suppression for marginal totals.`;
      suggestedCourses = [
        { id: 'course-quality', title: 'Statistical Disclosure Control & Anonymization', duration: '1.5 hrs' }
      ];
    } else {
      responseText = `VidyaDhara is your dedicated Mission Karmayogi statistical elevation portal. You can take adaptive assessments in Sampling, CPI Compilation, Data Quality, and Python Microdata Analytics to test your skills and unlock recommended iGOT learning paths.`;
      suggestedCourses = [
        { id: 'course-1', title: 'Sampling Techniques for Official Statistics', duration: '2.5 hrs' }
      ];
    }

    return NextResponse.json({
      success: true,
      query,
      answer: responseText,
      suggestedCourses,
    });
  } catch (error) {
    console.error('Error handling AI assistant query:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process AI assistant inquiry.' },
      { status: 500 }
    );
  }
}
