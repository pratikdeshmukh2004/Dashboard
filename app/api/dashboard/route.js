import { NextResponse } from 'next/server';
import { getDashboardData, getStats, getAnalysis } from '@/lib/data';

export async function GET() {
  try {
    const data = await getDashboardData();
    const stats = await getStats(data);
    const analysis = await getAnalysis(data);

    return NextResponse.json({
      data,
      stats,
      analysis
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}
