// import { Link } from 'react-router'
// import ScoreCircle from './ScoreCircle'

// const ResumeCard = ({ resume: { id, companyName, jobTitle, feedback, imagePath} }: { resume: Resume }) => {
//   return (
//     <Link to={`/resume/${id}`} className='resume-card animate-in fade-in duration-1000'>
//       <div className='resume-card header'>
//         <div className='flex flex-col gap-2'>
//         <h2 className='text-black font-bold break-words'>
//           {companyName}
//         </h2>
//         <h3 className="text-lg break-words text-gray-500">
//           {jobTitle}
//         </h3>

//       </div>
//       <div className="flex-shrink-0">
//         <ScoreCircle score={feedback.overallScore} />
//       </div>
//       </div>
//       <div className='gradiant-border animate-in fade-in duration-1000'>
// <div className='w-full h-full'>
//   <img src={imagePath} alt="resume" className="w-full h-[350px] max-sm:h-[200px] object-cover object-top"
//  />


// </div>
//       </div>
      
//     </Link>
//   )
// }

// export default ResumeCard
import { Link } from "react-router";
import ScoreCircle from "./ScoreCircle";

const ResumeCard = ({
  resume: { id, companyName, jobTitle, feedback, imagePath },
}: {
  resume: Resume;
}) => {
  return (
    <Link
      to={`/resume/${id}`}
      className="
        bg-white
        rounded-2xl
        p-5
        flex
        flex-col
        gap-4
        min-h-[420px]
        animate-in
        fade-in
        shadow-sm
        hover:shadow-lg
        hover:-translate-y-3
        transition-all
        duration-1000
      "
    >
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold text-gray-900 break-words">
            {companyName}
          </h2>
          <p className="text-sm text-gray-500 break-words">
            {jobTitle}
          </p>
        </div>

        <ScoreCircle score={feedback.overallScore} />
      </div>

      {/* Resume Preview */}
      <div className="mt-3 rounded-xl bg-gray-50 p-3 overflow-hidden">
        <img
          src={imagePath}
          alt="resume"
          className="
            w-full
            h-[280px]
            object-cover
            object-top
            rounded-lg
          "
        />
      </div>
    </Link>
  );
};

export default ResumeCard;
