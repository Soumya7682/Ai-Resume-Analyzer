// import Navbar from "~/compenent/Navbar";
// import type { Route } from "./+types/home";
// import { resumes } from "Contants";
// import ResumeCard from "~/compenent/ResumeCard";

// export function meta({ }: Route.MetaArgs) {
//   return [
//     { title: "Resume Checker" },
//     { name: "description", content: "Feedback For your job!" },
//   ];
// }

// export default function Home() {
//   return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
//     <Navbar />
//     <section className="main-section">
//       <div className="page-heading py-16">
//         <h1>Track your application</h1>
//         <h2>Review your submission and check AI-Powerd feedback</h2>
//       </div>   {resumes.length > 0 && (
//       <div className="resume-section">
//         {resumes.map((resume) => (
//           <ResumeCard key={resume.id} resume={resume} />
//         ))
//         }
//       </div>

//     )}
//     </section>



//   </main>
// }
import Navbar from "~/compenent/Navbar";
import type { Route } from "./+types/home";
import { resumes } from "Contants";
import ResumeCard from "~/compenent/ResumeCard";
import { useEffect } from 'react'
import { useNavigate } from 'react-router';
import { usePuterStore } from '~/lib/puter'


export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Resume Checker" },
    { name: "description", content: "Feedback For your job!" },
  ];
}

export default function Home() {
  const { auth } = usePuterStore();

  const navigate = useNavigate();
  useEffect(() => {
    if (!auth.isAuthenticated) navigate('/auth?next=/');
  }, [auth.isAuthenticated])
  return (
    <main className="min-h-screen bg-[url('/images/bg-main.svg')] bg-cover bg-no-repeat">
      <Navbar />
      {/* {window.puter.ai.chat()} */}

      <section className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center py-16">
          <h1 className="text-4xl font-semibold text-gray-900">
            Track your applications & Resume Ratings
          </h1>
          <h2 className="mt-3 text-gray-600">
            Review your submissions and check AI-powered feedback
          </h2>
        </div>

        {/* Resume Cards */}
        {resumes.length > 0 && (
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              gap-8
              pb-20
      
            "
          >
            {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
