"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { useToast } from "@/hooks/use-toast"
import { ShuttlecockIcon } from "@/components/icons/shuttlecock-icon"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  phone: z.string().min(10, "Phone number must be at least 10 digits."),
  dob: z.date({
    required_error: "A date of birth is required.",
  }),
  address: z.string().min(5, "Address must be at least 5 characters."),
  guardianName: z.string().min(2, "Guardian name must be at least 2 characters."),
  guardianPhone: z.string().min(10, "Guardian phone number must be at least 10 digits."),
  skillLevel: z.enum(["beginner", "intermediate", "advanced"], {
    required_error: "Please select a skill level.",
  }),
  previousExperience: z.string().optional(),
})

export default function RegisterPage() {
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      guardianName: "",
      guardianPhone: "",
      previousExperience: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast({
      title: "Registration Submitted!",
      description: "Thank you for registering. We will be in touch shortly.",
    })
    form.reset();
  }

  return (
    <div className="container mx-auto px-4 py-16">
        <Card className="max-w-4xl mx-auto shadow-xl">
            <CardHeader className="text-center">
                 <div className="flex items-center justify-center mb-4">
                    <ShuttlecockIcon className="h-10 w-10 text-primary mr-3" />
                    <CardTitle className="section-title">Student Registration</CardTitle>
                </div>
                <CardDescription className="text-lg text-muted-foreground">
                    Complete the form below to register a new student with the Barpeta Badminton Association.
                </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Student Information */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-semibold text-primary font-headline border-b pb-2">Student Information</h3>
                            <FormField
                                control={form.control}
                                name="fullName"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Full Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter student's full name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="dob"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col">
                                    <FormLabel>Date of Birth</FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button
                                            variant={"outline"}
                                            className={cn(
                                                "w-full pl-3 text-left font-normal",
                                                !field.value && "text-muted-foreground"
                                            )}
                                            >
                                            {field.value ? (
                                                format(field.value, "PPP")
                                            ) : (
                                                <span>Pick a date</span>
                                            )}
                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                            </Button>
                                        </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={field.value}
                                            onSelect={field.onChange}
                                            disabled={(date) =>
                                            date > new Date() || date < new Date("1950-01-01")
                                            }
                                            initialFocus
                                        />
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="address"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Home Address</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Enter student's home address" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        {/* Guardian & Contact Information */}
                        <div className="space-y-6">
                             <h3 className="text-xl font-semibold text-primary font-headline border-b pb-2">Guardian & Contact</h3>
                            <FormField
                                control={form.control}
                                name="guardianName"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Parent/Guardian Full Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter parent or guardian's name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Contact Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter a contact email" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="guardianPhone"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Contact Phone</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter a contact phone number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>
                  
                    {/* Badminton Experience */}
                     <div>
                        <h3 className="text-xl font-semibold text-primary font-headline border-b pb-2 mb-6">Badminton Experience</h3>
                        <div className="grid md:grid-cols-2 gap-8">
                             <FormField
                                control={form.control}
                                name="skillLevel"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Skill Level</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                        <SelectValue placeholder="Select the student's skill level" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="beginner">Beginner</SelectItem>
                                        <SelectItem value="intermediate">Intermediate</SelectItem>
                                        <SelectItem value="advanced">Advanced</SelectItem>
                                    </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="previousExperience"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Previous Experience</FormLabel>
                                    <FormControl>
                                        <Textarea
                                        placeholder="Describe any previous training, clubs, or tournaments."
                                        className="resize-none"
                                        {...field}
                                        />
                                    </FormControl>
                                    <FormDescription>
                                        This is optional, but helps us place the student appropriately.
                                    </FormDescription>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    <div className="flex justify-center pt-8">
                        <Button type="submit" size="lg">Register Student</Button>
                    </div>
                </form>
              </Form>
            </CardContent>
        </Card>
    </div>
  )
}
