import React from 'react';

const Manage = () => {
    return (
        <div className="px-4 md:px-10 lg:px-20 py-10 space-y-16">
            <h1 className='text-center font-bold text-3xl md:text-4xl lg:text-5xl leading-snug'>
                How to Manage & Study in{" "}
                <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent text-4xl md:text-5xl font-bold">
                    Time2Study
                </span>{" "}
                Effectively
            </h1>

            {/* #1 */}
            <div className='flex flex-col md:flex-row items-center gap-10 md:gap-20'>
                <div className='flex-1 text-center md:text-left'>
                    <h1 className='font-bold text-4xl md:text-5xl text-orange-600 mb-2'>#1</h1>
                    <h2 className='text-2xl md:text-3xl font-bold mb-3'>Create a Distraction-Free Study Zone</h2>
                    <p className='text-gray-700 text-base md:text-lg'>
                        Choose a quiet, clean space for study—away from TV, phones, and noise. Use noise-canceling headphones if needed.
                        You can also install website blockers during study time. A focused environment helps improve attention span and productivity.
                    </p>
                </div>
                <div className='flex-1'>
                    <img className='w-full h-auto rounded-xl object-cover p-5 md:p-10' 
                         src="https://i.ibb.co/TMfLr3Px/woman-headphones-laptop-collab-jpg.webp" 
                         alt="Study Zone" />
                </div>
            </div>

            {/* #2 */}
            <div className='flex flex-col-reverse md:flex-row items-center gap-10 md:gap-20'>
                <div className='flex-1'>
                    <img className='w-full h-auto rounded-xl object-cover p-5 md:p-10' 
                         src="https://i.ibb.co/39K4HWkv/man-glasses-laptop-jpg.webp" 
                         alt="Study Zone" />
                </div>
                <div className='flex-1 text-center md:text-left'>
                    <h1 className='font-bold text-4xl md:text-5xl text-orange-600 mb-2'>#2</h1>
                    <h2 className='text-2xl md:text-3xl font-bold mb-3'>Set a Daily Study Routine</h2>
                    <p className='text-gray-700 text-base md:text-lg'>
                        Create a consistent schedule for your learning. Whether it's early morning or late evening, stick to the time that suits you best. 
                        A fixed routine builds discipline and helps avoid last-minute rush before exams or deadlines. 
                        Treat online study as seriously as physical classes.
                    </p>
                </div>
            </div>

            {/* #3 */}
            <div className='flex flex-col md:flex-row items-center gap-10 md:gap-20'>
                <div className='flex-1 text-center md:text-left'>
                    <h1 className='font-bold text-4xl md:text-5xl text-orange-600 mb-2'>#3</h1>
                    <h2 className='text-2xl md:text-3xl font-bold mb-3'>Use a To-Do List or Calendar</h2>
                    <p className='text-gray-700 text-base md:text-lg'>
                        Break your course into smaller parts like modules or topics. Use tools like Google Calendar or Notion to plan your daily and weekly study targets. 
                        Checking off completed tasks gives you a sense of progress and keeps you motivated throughout the course.
                    </p>
                </div>
                <div className='flex-1'>
                    <img className='w-full h-auto rounded-xl object-cover p-5 md:p-10' 
                         src="https://i.ibb.co/r2VvQ151/woman-tablet-smiling-collab-jpg.webp" 
                         alt="Study Zone" />
                </div>
            </div>

            {/* #4 */}
            <div className='flex flex-col-reverse md:flex-row items-center gap-10 md:gap-20'>
                <div className='flex-1'>
                    <img className='w-full h-auto rounded-xl object-cover p-5 md:p-10' 
                         src="https://i.ibb.co/whQKY2vR/woman-daughter-smiling-jpg.webp" 
                         alt="Study Zone" />
                </div>
                <div className='flex-1 text-center md:text-left'>
                    <h1 className='font-bold text-4xl md:text-5xl text-orange-600 mb-2'>#4</h1>
                    <h2 className='text-2xl md:text-3xl font-bold mb-3'>Study Together & Practice Actively</h2>
                    <p className='text-gray-700 text-base md:text-lg'>
                        Learning with someone—even a parent or sibling—makes study more interactive and enjoyable. 
                        Try to explain what you've learned to a family member, as teaching others reinforces your knowledge. 
                        Take written notes, revise often, and test yourself with quizzes or exercises.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Manage;
