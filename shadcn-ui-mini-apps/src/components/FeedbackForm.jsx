import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

function FeedbackForm() {
  const [userInput, setUserInput] = useState({
    fullName: "",
    emailId: "",
    message: ""
  });

  const [result, setResult] = useState(null);

  const updateField = (event) => {
    const { name, value } = event.target;
    setUserInput((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const submitForm = () => {
    setResult(userInput);
    setUserInput({
      fullName: "",
      emailId: "",
      message: ""
    });
  };

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>User Feedback</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <Input
          name="fullName"
          placeholder="Enter your name"
          value={userInput.fullName}
          onChange={updateField}
        />

        <Input
          name="emailId"
          placeholder="Enter your email"
          value={userInput.emailId}
          onChange={updateField}
        />

        <Textarea
          name="message"
          placeholder="Write your feedback here"
          value={userInput.message}
          onChange={updateField}
        />

        <Button onClick={submitForm}>Send Feedback</Button>

        {result && (
          <div className="mt-4 rounded border p-3 text-sm">
            <p><b>Name:</b> {result.fullName}</p>
            <p><b>Email:</b> {result.emailId}</p>
            <p><b>Feedback:</b> {result.message}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default FeedbackForm;
