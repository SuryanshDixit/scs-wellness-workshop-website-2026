'use client'

import Image from "next/image"

const speakers = [
  {
    name: "Dr. Jitendra Nagpal",
    role: "Senior Consultant Psychiatrist",
    org: "Moolchand Medicity, New Delhi",
    image: "/speakers/Dr-Jitendra-Nagpal.jpg",
    desc: "Renowned psychiatrist with focus on child, adolescent and women mental health. Director of Expressions India and advisor to the Institute of Child Development and Adolescent Health.",
  },
  {
    name: "Dr. Rajendra K. Dhamija",
    role: "Director & Professor of Neurology",
    org: "Institute of Human Behaviour & Allied Sciences (IHBAS), New Delhi",
    image: "/speakers/rajinder.jpg",
    desc: "Distinguished neurologist with more than 30 years of experience in neurology and public health. Known for pioneering research in stroke and movement disorders.",
  },
  {
    name: "Prof. S.K. Chaturvedi",
    role: "Designation",
    org: "Organization",
    image: "/speakers/SKC September 2024.JPG",
    desc: "Speaker description will be added here.",
  },
  {
    name: "Dr. V. Balhara",
    role: "Designation",
    org: "Organization",
    image: "/speakers/speaker4.jpg",
    desc: "Speaker description will be added here.",
  },
  {
    name: "Dr. Lokendra",
    role: "Designation",
    org: "Organization",
    image: "/speakers/speaker5.jpg",
    desc: "Speaker description will be added here.",
  },
]

export default function SpeakersPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-20 px-8">

      {/* Title */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif text-slate-800">
          Distinguished Speakers
        </h1>
        <p className="mt-4 text-slate-500 text-lg">
          Experts guiding the Wellness Workshop 2026
        </p>
      </div>

      {/* Speaker List */}
      <div className="max-w-5xl mx-auto space-y-12">

        {speakers.map((speaker, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row gap-8 items-center bg-white rounded-3xl shadow-lg p-6 md:p-8 hover:shadow-xl hover:-translate-y-1 transition cursor-pointer"
          >

            {/* Image */}
            <div className="relative w-[200px] h-[220px] flex-shrink-0 rounded-2xl overflow-hidden">
              <Image
                src={speaker.image}
                alt={speaker.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Text */}
            <div className="flex-1 text-center md:text-left">

              <h2 className="text-2xl font-semibold text-slate-800">
                {speaker.name}
              </h2>

              <p className="text-blue-500 font-medium mt-1">
                {speaker.role}
              </p>

              <p className="text-slate-500 text-sm mt-1">
                {speaker.org}
              </p>

              <p className="text-slate-600 mt-4 leading-relaxed">
                {speaker.desc}
              </p>

            </div>

          </div>
        ))}

      </div>
    </div>
  )
}