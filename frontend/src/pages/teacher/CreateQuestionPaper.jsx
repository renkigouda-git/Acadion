import {
  useState
} from "react";

import toast from "react-hot-toast";

import {
  useNavigate
} from "react-router-dom";

import {
  createQuestionPaper
} from "../../services/paperService";

import "./CreateQuestionPaper.css";

function CreateQuestionPaper() {

  const navigate =
    useNavigate();

  const [loading,
    setLoading] =
      useState(false);

  const [formData,
    setFormData] =
      useState({

        paperId: "",

        subject: "",

        internalNo: "",

        questions: [
          {
            questionId: "Q1",

            text: "",

            section: "",

            groupName: "",

            optionalQuestion: false,

            parentQuestion: "",

            maxAttempt: 1,

            questionType: "THEORY",

            marks: "",

            topic: "",

            options: [],
          },
        ],
      });

  const handleQuestionChange =
    (
      index,
      field,
      value
    ) => {

      const updatedQuestions =
        [...formData.questions];

      updatedQuestions[index][field] =
        value;

      setFormData({
        ...formData,
        questions:
          updatedQuestions,
      });
    };

  const addQuestion = () => {

    setFormData({

      ...formData,

      questions: [

        ...formData.questions,

        {
          questionId:
            `Q${
              formData.questions
                .length + 1
            }`,

          text: "",

          section: "",

          groupName: "",

          optionalQuestion: false,

          parentQuestion: "",

          maxAttempt: 1,

          questionType: "THEORY",

          marks: "",

          topic: "",

          options: [],
        },
      ],
    });
  };

  const deleteQuestion =
    (index) => {

      const updatedQuestions =
        formData.questions.filter(
          (_, i) =>
            i !== index
        );

      setFormData({
        ...formData,
        questions:
          updatedQuestions,
      });
    };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);

        await createQuestionPaper(
          formData
        );

        localStorage.setItem(
          "paperSuccess",
          "Question Paper Created Successfully"
        );

        toast.success(
          localStorage.getItem(
            "paperSuccess"
          )
        );

        setTimeout(() => {

          navigate(
            "/teacher/paper-analysis"
          );

        }, 1500);

      } catch (error) {

        toast.error(
          "Failed to create paper"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div className="create-paper-page">

      <button
        className="back-btn"
        onClick={() =>
          navigate(
            "/teacher/manage-papers"
          )
        }
      >
        ← Back
      </button>

      <div className="create-paper-header">

        <h1>
          Create Question Paper
        </h1>

        <p>
          Create structured university
          question papers with groups,
          optional questions and sections.
        </p>

      </div>

      <form
        className="paper-form"
        onSubmit={handleSubmit}
      >

        <div className="top-grid">

          <input
            type="text"
            placeholder="Paper ID"
            value={formData.paperId}
            onChange={(e) =>
              setFormData({
                ...formData,
                paperId:
                  e.target.value,
              })
            }
            required
          />

          <input
            type="text"
            placeholder="Subject"
            value={formData.subject}
            onChange={(e) =>
              setFormData({
                ...formData,
                subject:
                  e.target.value,
              })
            }
            required
          />

          <input
            type="number"
            placeholder="Internal No"
            value={
              formData.internalNo
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                internalNo:
                  e.target.value,
              })
            }
            required
          />

        </div>

        {formData.questions.map(
          (
            question,
            index
          ) => (

            <div
              className="question-box"
              key={index}
            >

              <div className="question-top">

                <h3>
                  {
                    question.questionId
                  }
                </h3>

                <button
                  type="button"
                  className="delete-question-btn"
                  onClick={() =>
                    deleteQuestion(
                      index
                    )
                  }
                >
                  Delete
                </button>

              </div>

              <textarea
                placeholder="Question"
                value={
                  question.text
                }
                onChange={(e) =>
                  handleQuestionChange(
                    index,
                    "text",
                    e.target.value
                  )
                }
                required
              />

              <div className="question-grid">

                <input
                  type="text"
                  placeholder="Section / Module"
                  value={
                    question.section
                  }
                  onChange={(e) =>
                    handleQuestionChange(
                      index,
                      "section",
                      e.target.value
                    )
                  }
                />

                <input
                  type="text"
                  placeholder="Group Name"
                  value={
                    question.groupName
                  }
                  onChange={(e) =>
                    handleQuestionChange(
                      index,
                      "groupName",
                      e.target.value
                    )
                  }
                />

                <input
                  type="text"
                  placeholder="Parent Question"
                  value={
                    question.parentQuestion
                  }
                  onChange={(e) =>
                    handleQuestionChange(
                      index,
                      "parentQuestion",
                      e.target.value
                    )
                  }
                />

                <input
                  type="number"
                  placeholder="Max Attempt"
                  value={
                    question.maxAttempt
                  }
                  onChange={(e) =>
                    handleQuestionChange(
                      index,
                      "maxAttempt",
                      e.target.value
                    )
                  }
                />

                <input
                  type="number"
                  placeholder="Marks"
                  value={
                    question.marks
                  }
                  onChange={(e) =>
                    handleQuestionChange(
                      index,
                      "marks",
                      e.target.value
                    )
                  }
                  required
                />

                <input
                  type="text"
                  placeholder="Topic"
                  value={
                    question.topic
                  }
                  onChange={(e) =>
                    handleQuestionChange(
                      index,
                      "topic",
                      e.target.value
                    )
                  }
                  required
                />

              </div>

              <div className="question-bottom">

                <select
                  value={
                    question.questionType
                  }
                  onChange={(e) =>
                    handleQuestionChange(
                      index,
                      "questionType",
                      e.target.value
                    )
                  }
                >

                  <option value="THEORY">
                    THEORY
                  </option>

                  <option value="MCQ">
                    MCQ
                  </option>

                  <option value="SHORT">
                    SHORT
                  </option>

                </select>

                <label className="optional-check">

                  <input
                    type="checkbox"
                    checked={
                      question.optionalQuestion
                    }
                    onChange={(e) =>
                      handleQuestionChange(
                        index,
                        "optionalQuestion",
                        e.target.checked
                      )
                    }
                  />

                  Optional Question

                </label>

              </div>

            </div>
          )
        )}

        <button
          type="button"
          className="add-btn"
          onClick={addQuestion}
        >
          + Add Question
        </button>

        <button type="submit">

          {loading
            ? "Creating..."
            : "Create Paper"}

        </button>

      </form>

    </div>
  );
}

export default CreateQuestionPaper;