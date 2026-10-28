import { createFileRoute } from '@tanstack/react-router';
import { allEducations, allJobs } from 'content-collections';
import { marked } from 'marked';
import { useMemo, useState } from 'react';

import ThemeToggle from '#/components/ThemeToggle';
import { Badge } from '#/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card';
import { Checkbox } from '#/components/ui/checkbox';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '#/components/ui/hover-card';
import { Separator } from '#/components/ui/separator';

export const Route = createFileRoute('/old')({
  component: App,
});

function App() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Get unique tags from all jobs
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    allJobs.forEach((job) => {
      job.tags.forEach((tag) => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, []);

  // Filter jobs based on selected tags
  const filteredJobs = useMemo(() => {
    if (selectedTags.length === 0) return allJobs;
    return allJobs.filter((job) => selectedTags.some((tag) => job.tags.includes(tag)));
  }, [selectedTags]);

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar with filters */}
        <div className="sticky top-0 min-h-screen w-72 border-r bg-card p-8">
          <h3 className="mb-6 text-lg font-semibold text-card-foreground">
            Skills & Technologies
          </h3>
          <div className="space-y-4">
            {allTags.map((tag) => (
              <div key={tag} className="group flex items-center space-x-3">
                <Checkbox
                  id={tag}
                  checked={selectedTags.includes(tag)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedTags([...selectedTags, tag]);
                    } else {
                      setSelectedTags(selectedTags.filter((t) => t !== tag));
                    }
                  }}
                />
                <label
                  htmlFor={tag}
                  className="cursor-pointer text-sm leading-none font-medium text-muted-foreground transition-colors group-hover:text-foreground"
                >
                  {tag}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 p-8 lg:p-12">
          <div className="mx-auto max-w-4xl space-y-12">
            <div className="flex justify-end">
              <ThemeToggle />
            </div>

            <div className="space-y-4 text-center">
              <h1 className="bg-linear-to-r from-foreground via-muted-foreground to-foreground bg-clip-text text-5xl font-bold text-transparent">
                My Resume
              </h1>
              <p className="text-lg text-muted-foreground">
                Professional Experience & Education
              </p>
              <Separator className="mt-8" />
            </div>

            {/* Career Summary */}
            <Card className="border-0 bg-card/50 shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl text-card-foreground">
                  Career Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-8">
                  <p className="flex-1 leading-relaxed text-muted-foreground">
                    I am a passionate and driven professional seeking opportunities that
                    will leverage my extensive experience in frontend development while
                    providing continuous growth and learning opportunities. My goal is to
                    contribute to innovative projects that challenge me to expand my skill
                    set and make meaningful impacts through technology.
                  </p>
                  <img
                    src="/headshot-on-white.jpg"
                    alt="Professional headshot"
                    className="h-52 w-44 rounded-2xl object-cover shadow-md transition-transform hover:scale-105"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Work Experience */}
            <section className="space-y-6">
              <h2 className="text-3xl font-semibold text-foreground">Work Experience</h2>
              <div className="space-y-6">
                {filteredJobs.map((job) => (
                  <Card
                    key={job.jobTitle}
                    className="border-0 shadow-md transition-shadow hover:shadow-lg"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <CardTitle className="text-xl text-card-foreground">
                            {job.jobTitle}
                          </CardTitle>
                          <p className="font-medium text-primary">
                            {job.company} - {job.location}
                          </p>
                        </div>
                        <Badge variant="secondary" className="text-sm">
                          {job.startDate} - {job.endDate || 'Present'}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-6 leading-relaxed text-muted-foreground">
                        {job.summary}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {job.tags.map((tag) => (
                          <HoverCard key={tag}>
                            <HoverCardTrigger>
                              <Badge
                                variant="outline"
                                className="cursor-pointer transition-colors hover:bg-accent"
                              >
                                {tag}
                              </Badge>
                            </HoverCardTrigger>
                            <HoverCardContent className="w-64">
                              <p className="text-sm text-muted-foreground">
                                Experience with {tag} in professional development
                              </p>
                            </HoverCardContent>
                          </HoverCard>
                        ))}
                      </div>
                      {job.content && (
                        <div
                          className="prose prose-sm dark:prose-invert mt-6 max-w-none text-muted-foreground"
                          dangerouslySetInnerHTML={{
                            __html: marked(job.content),
                          }}
                        />
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="space-y-6">
              <h2 className="text-3xl font-semibold text-foreground">Education</h2>
              <div className="space-y-6">
                {allEducations.map((education) => (
                  <Card
                    key={education.school}
                    className="border-0 shadow-md transition-shadow hover:shadow-lg"
                  >
                    <CardHeader>
                      <CardTitle className="text-xl text-card-foreground">
                        {education.school}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="leading-relaxed text-muted-foreground">
                        {education.summary}
                      </p>
                      {education.content && (
                        <div
                          className="prose prose-sm dark:prose-invert mt-6 max-w-none text-muted-foreground"
                          dangerouslySetInnerHTML={{
                            __html: marked(education.content),
                          }}
                        />
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
