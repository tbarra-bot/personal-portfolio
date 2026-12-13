
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { GraduationCap, Award } from "lucide-react";

const educationList = [
  {
    degree: "Senior High School",
    institution: "AMA Computer Learning Center - 2023 Present",
    period: "2012 - 2016",
    description:
      "Focused on TVL Track - ICT Track, witt training in programing fundamentals, coding, and computer systems.",
    achievements: [
      "TVL - ICT Track",
      "Active in School Activities",
      "Capstone Project Lead",
    ],
  },
  {
    degree: "Junior High School",
    institution: "Concepcion Pequena National High School - Graduated",
    period: "2005 - 2010",
    description:
      "Completed junior high school education in Concepcion Pequena, Naga City with focus on academic development.",
    achievements: [
      "Acdemic Excellence",
      "Active School Participation",
    ],
  },
  {
    degree: "Primmary",
    institution: "Concepcion Grande Elementary School - Graduated: 2018",
    period: "1999 - 2003",
    description:
      "Completed primary education Concepcion Grande, Naga City with a focus on foundational learning and discipline.",
    achievements: [
      "Academic Excellence",
      "Active School Participation",
    ],
  },
];

export default function Education() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Education
        </h1>

        <p className="text-muted-foreground mt-1">
          Academic background and formal training.
        </p>
      </div>

      {/* Education List */}
      <div className="space-y-6">

        {educationList.map((item, idx) => (
          <Card key={idx} className="overflow-hidden">

            <CardHeader>
              <div className="flex items-start justify-between gap-4">

                <div className="space-y-2">

                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-6 w-6 text-primary" />

                    <CardTitle className="text-xl">
                      {item.degree}
                    </CardTitle>
                  </div>

                  <CardDescription className="text-base">
                    {item.institution}
                  </CardDescription>

                </div>

                <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                  {item.period}
                </span>

              </div>
            </CardHeader>

            <CardContent className="space-y-4">

              <p className="text-sm text-muted-foreground">
                {item.description}
              </p>

              <div className="space-y-3">

                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <Award className="h-4 w-4 text-primary" />
                  Achievements
                </h3>

                <ul className="space-y-2">
                  {item.achievements.map((achievement, achievementIdx) => (
                    <li
                      key={achievementIdx}
                      className="flex items-center gap-2 text-sm"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {achievement}
                    </li>
                  ))}
                </ul>

              </div>

            </CardContent>

          </Card>
        ))}

      </div>
    </div>
  );
}
