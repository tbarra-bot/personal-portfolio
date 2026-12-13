
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const hobbies = [
  {
    title: "Scrapbooking",
    description:
      "Creating and decorating scrapbooks to keep memories, photos, and creative ideas.",
  },
  {
    title: "Designing",
    description:
      "Expressing creativity through designing layouts, posters, and digital designs.",
  },
  {
    title: "Watching Movies",
    description:
      "Enjoying different kinds of movies to relax and get new ideas and inspiration.",
  },
  {
    title: "Fitness & Running",
    description:
      "Staying active through regular workout sessions and weekend runs.",
  },
  {
    title: "Reading",
    description:
      "Fascinated by stories and books that help me learn and imagine new things.",
  },
  {
    title: "Exploring New Things",
    description:
      "Discovering and exploring new places, ideas, and experiences.",
  },
];

export default function Hobbies() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Hobbies & Interests
        </h1>

        <p className="text-muted-foreground mt-1">
          What I enjoy doing outside of coding.
        </p>
      </div>

      {/* Hobbies Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {hobbies.map((hobby) => (
          <Card
            key={hobby.title}
            className="hover:shadow-md transition-shadow"
          >
            <CardHeader>
              <CardTitle className="text-lg">
                {hobby.title}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {hobby.description}
              </p>
            </CardContent>
          </Card>
        ))}

      </div>
    </div>
  );
} 