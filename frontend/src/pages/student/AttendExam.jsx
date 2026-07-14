import {
  useEffect,
  useState
} from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import toast from "react-hot-toast";

import {
  getPaperById
} from "../../services/paperService";

import {
  submitResponses
} from "../../services/responseService";

import "./AttendExam.css";

function AttendExam() {

  const { paperId } =
    useParams();

  const navigate =
    useNavigate();

  const [paper, setPaper] =
    useState(null);

  const [answers, setAnswers] =
    useState({});

  const [submitting,
    setSubmitting] =
      useState(false);

  useEffect(() => {

    fetchPaper();

  }, []);

  const fetchPaper =
    async () => {

      try {

        const data =
          await getPaperById(
            paperId
          );

        setPaper(data);

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to load exam"
        );
      }
    };

  const handleAnswer =
    (questionId, value) => {

      setAnswers({
        ...answers,
        [questionId]: value,
      });
    };

  const handleSubmit =
    async () => {

      try {

        const hasAnswer =
          Object.values(
            answers
          ).some(
            (answer) =>
              answer.trim() !== ""
          );

        if (!hasAnswer) {

          toast.error(
            "Write at least one answer"
          );

          return;
        }

        setSubmitting(true);

        const payload = {

          usn:
            localStorage.getItem(
              "usn"
            ),

          paperId,

          responses:

            paper.questions.map(
              (q) => ({

                questionId:
                  q.questionId,

                answer:
                  answers[
                    q.questionId
                  ] || "",
              })
            ),
        };

        const response =
          await submitResponses(
            payload
          );

        console.log(
          "Submit Response:",
          response
        );

        toast.success(
          "Exam submitted successfully!"
        );

        setTimeout(() => {

          navigate(
            "/student/exams"
          );

        }, 1500);

      } catch (error) {

        console.log(error);

        toast.error(

          error.response?.data ||
          "Submission Failed"

        );

      } finally {

        setSubmitting(false);
      }
    };

  if (!paper) {

    return (
      <div className="loading">
        Loading...
      </div>
    );
  }

  return (

    <div className="attend-page">

      <div className="attend-header">

        <h1>
          {paper.subject}
        </h1>

        <p>
          Internal:
          {" "}
          {paper.internalNo}
        </p>

      </div>

      <div className="question-list">

        {paper.questions.map(
          (question) => (

            <div
              className="question-card"
              key={
                question.questionId
              }
            >

              <div className="question-meta">

                <strong>
                  {
                    question.questionId
                  }
                </strong>

                <span>
                  {
                    question.topic
                  }
                </span>

                <span>

                  {
                    question.marks
                  }

                  {" "}
                  Marks

                </span>

              </div>

              <p>
                {question.text}
              </p>

              <textarea
                placeholder="Write your answer..."
                onChange={(e) =>
                  handleAnswer(
                    question.questionId,
                    e.target.value
                  )
                }
              />

            </div>
          )
        )}

      </div>

      <button
        className="submit-btn"
        onClick={handleSubmit}
        disabled={submitting}
      >

        {submitting
          ? "Submitting..."
          : "Submit Exam"}

      </button>

    </div>
  );
}

export default AttendExam;