import FeedbackForm from "./components/FeedbackForm";
import ImageSlideshow from "./components/ImageSlideshow";
import TodoApp from "./components/TodoApp";

function MainApp() {
  return (
    <main className="mx-auto max-w-2xl space-y-10 p-6">
      <section>
        <FeedbackForm />
      </section>

      <section>
        <ImageSlideshow />
      </section>

      <section>
        <TodoApp />
      </section>
    </main>
  );
}

export default MainApp;
