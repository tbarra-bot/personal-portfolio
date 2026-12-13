
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto p-4">

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Contact Me
        </h1>

        <p className="text-muted-foreground mt-1">
          Have a question, collaboration idea, or project in mind?
          Reach out below!
        </p>
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="space-y-4">

          {/* Email */}
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary" />

              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  Email
                </p>
                <p className="text-sm font-semibold">
                  tbarra@ncf.edu.ph
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Phone */}
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary" />

              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  Phone
                </p>
                <p className="text-sm font-semibold">
                  09318818447
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Location */}
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" />

              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  Location
                </p>
                <p className="text-sm font-semibold">
                  Naga City, Philippines
                </p>
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Contact Form */}
        <Card className="md:col-span-2">

          <CardHeader>
            <CardTitle>Send a Message</CardTitle>

            <CardDescription>
              Fill out the form below and I'll get back to you soon.
            </CardDescription>
          </CardHeader>

          <CardContent>

            <form
              className="space-y-4"
              action="mailto:fimperial@ncf.edu.ph"
              method="post"
              encType="text/plain"
            >

              {/* Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>

                  <Input
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>

                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>

              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  Subject
                </label>

                <Input
                  id="subject"
                  name="subject"
                  placeholder="What is this about?"
                  required
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>

                <Textarea
                  id="message"
                  name="message"
                  placeholder="Write your message here..."
                  rows={5}
                  required
                />
              </div>

              {/* Submit Button */}
              <Button type="submit" className="w-full sm:w-auto">
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </Button>

            </form>

          </CardContent>
        </Card>

      </div>
    </div>
  );
}
