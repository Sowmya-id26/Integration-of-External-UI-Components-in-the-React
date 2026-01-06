import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const slides = [
  "https://via.placeholder.com/400x250?text=Slide+One",
  "https://via.placeholder.com/400x250?text=Slide+Two",
  "https://via.placeholder.com/400x250?text=Slide+Three"
];

function ImageSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const showNext = () => {
    setCurrentSlide((oldIndex) =>
      oldIndex === slides.length - 1 ? 0 : oldIndex + 1
    );
  };

  const showPrevious = () => {
    setCurrentSlide((oldIndex) =>
      oldIndex === 0 ? slides.length - 1 : oldIndex - 1
    );
  };

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Photo Viewer</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 text-center">
        <img
          src={slides[currentSlide]}
          alt={`Slide ${currentSlide + 1}`}
          className="mx-auto rounded-md"
        />

        <div className="flex justify-center gap-4">
          <Button variant="outline" onClick={showPrevious}>
            Back
          </Button>
          <Button onClick={showNext}>
            Forward
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default ImageSlideshow;
