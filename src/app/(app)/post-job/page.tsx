import PostJobForm from "@/components/recruiter/post-job-form";

export default function PostJobPage() {
    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold tracking-tight">Post a New Job</h1>
                <p className="text-muted-foreground">
                    Fill out the form below to post a new job opening for students.
                </p>
            </div>
            <PostJobForm />
        </div>
    );
}
