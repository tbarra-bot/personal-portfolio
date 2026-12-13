
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { User, Code2, Lightbulb } from "lucide-react";

const skills = [
  "JavaScript / TypeScript",
  "React & Next.js",
  "Tailwind CSS",
  "Node.js & Express",
  "MySQL / Oracle",
  "Git & GitHub",
  "REST APIs & GraphQL",
  "Shadcn UI",
];

export default function About() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          About Me
        </h1>

        <p className="text-muted-foreground mt-1">
          A bit about my background, passion, and technical skillset.
        </p>
      </div>

      {/* My Story */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            My Story
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4 text-muted-foreground leading-relaxed">

          <p>
            My journey as an IT student has been a learning experience filled with challenges, discoveries, 
            and new opportunities. Throughout my studies, I have been introduced to different areas of technology, 
            including programming, web development, and database management. 
          </p>

          <p>
            Although coding is not necessarily my strongest interest, I appreciate the opportunity to 
            learn and understand how technology works. I am still exploring the different fields of IT 
            to discover where my interests and abilities fit best. For me, learning is not about being 
            perfect but about being willing to try, improve, and grow.
          </p>

          <p>
            My goal is to finish my studies, discover my strengths, and find a career path that suits
            my interests and abilities. I want to continue learning, become more confident in what I do,
            and make the most of every opportunity that comes my way.
          </p>

        </CardContent>
      </Card>

      {/* Skills and Technologies */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code2 className="h-5 w-5 text-primary" />
            Skills & Technologies
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="flex flex-wrap gap-2">

            {skills.map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="text-sm px-3 py-1"
              >
                {skill}
              </Badge>
            ))}

          </div>
        </CardContent>
      </Card>

      {/* Personal Goal */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-primary" />
            My Goal
          </CardTitle>
        </CardHeader>

        <CardContent className="text-muted-foreground leading-relaxed">
          My goal is to finish my studies, discover my strengths, and find a career path that suits 
          my interests and abilities. I want to continue learning, become more confident in what I do,
          and make the most of every opportunity that comes my way.
        </CardContent>
      </Card>

    </div>
  );
}
