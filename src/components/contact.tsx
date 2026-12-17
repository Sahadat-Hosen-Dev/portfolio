import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { Card } from "@/components/ui/card";

export default function ContactForm() {
  return (
    <Card className="h-full p-6 shadow-md shadow-zinc-950/5 sm:p-8">
      <div>
        <h3 className="text-2xl font-semibold">Send me a message</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Write a valuable message, how can I help you?
        </p>
      </div>

      <form action="" className="mt-2 space-y-5 *:space-y-2">
        <div>
          <Label htmlFor="name" className="block">
            Full name
          </Label>
          <Input type="text" id="name" required />
        </div>

        <div>
          <Label htmlFor="email" className="block">
            Email
          </Label>
          <Input type="email" id="email" required />
        </div>

        <div>
          <Label htmlFor="msg" className="block">
            Message
          </Label>
          <Textarea id="msg" rows={4} />
        </div>

        <Button className="w-full bg-blue-600 text-white hover:bg-blue-700 sm:w-auto">
          Send Message
        </Button>
      </form>
    </Card>
  );
}
