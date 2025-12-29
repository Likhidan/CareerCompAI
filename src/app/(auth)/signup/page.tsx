import { SignUpForm } from "@/components/auth/signup-form";
import { Card, CardContent } from "@/components/ui/card";

export default function SignUpPage() {
    return (
        <Card className="w-full max-w-lg">
            <CardContent className="p-8">
                <SignUpForm />
            </CardContent>
        </Card>
    )
}
