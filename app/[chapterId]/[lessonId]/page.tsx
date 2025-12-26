import { LessonPageClient } from './LessonPageClient';

interface LessonPageProps {
  params: Promise<{
    chapterId: string;
    lessonId: string;
  }>;
}

export default async function LessonPage({ params }: LessonPageProps) {
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/66c54110-5b6d-43ef-9bf5-3b1ea67431e7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'page.tsx:13',message:'LessonPage entry - params is Promise',data:{paramsType:typeof params,isPromise:params instanceof Promise},timestamp:Date.now(),sessionId:'debug-session',runId:'pre-fix',hypothesisId:'A'})}).catch(()=>{});
  // #endregion
  
  const resolvedParams = await params;
  
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/66c54110-5b6d-43ef-9bf5-3b1ea67431e7',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'page.tsx:18',message:'Params resolved',data:{chapterId:resolvedParams.chapterId,lessonId:resolvedParams.lessonId},timestamp:Date.now(),sessionId:'debug-session',runId:'pre-fix',hypothesisId:'A'})}).catch(()=>{});
  // #endregion
  
  return <LessonPageClient chapterId={resolvedParams.chapterId} lessonId={resolvedParams.lessonId} />;
}
