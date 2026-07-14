import {
  useEffect,
  useState
} from "react";

import toast from "react-hot-toast";

import {
  useNavigate
} from "react-router-dom";

import {
  getAllPapers,
  deletePaper,
  updatePaper
} from "../../services/paperService";

import "./UploadedPaperAnalysis.css";

function UploadedPaperAnalysis() {

  const navigate =
    useNavigate();

  const [papers,
    setPapers] =
      useState([]);

  const [editingPaper,
    setEditingPaper] =
      useState(null);

  const [editData,
    setEditData] =
      useState({
        subject: "",
        internalNo: "",
        questions: [],
      });

  const fetchPapers =
    async () => {

      try {

        const data =
          await getAllPapers();

        setPapers(data);

      } catch {

        toast.error(
          "Failed to load papers"
        );
      }
    };

  useEffect(() => {

    fetchPapers();

  }, []);

  const handleDelete =
    async (paperId) => {

      try {

        await deletePaper(
          paperId
        );

        localStorage.setItem(
          "paperSuccess",
          "Paper Deleted Successfully"
        );

        toast.success(
          localStorage.getItem(
            "paperSuccess"
          )
        );

        fetchPapers();

      } catch {

        toast.error(
          "Delete Failed"
        );
      }
    };

  const handleEdit =
    (paper) => {

      setEditingPaper(
        paper.paperId
      );

      setEditData({

        subject:
          paper.subject,

        internalNo:
          paper.internalNo,

        questions:
          paper.questions || [],
      });
    };

  const handleUpdate =
    async (paper) => {

      try {

        const updatedPaper = {

          paperId:
            paper.paperId,

          subject:
            editData.subject,

          internalNo:
            Number(
              editData.internalNo
            ),

          questions:
            editData.questions,
        };

        await updatePaper(
          paper.paperId,
          updatedPaper
        );

        localStorage.setItem(
          "paperSuccess",
          "Paper Updated Successfully"
        );

        toast.success(
          localStorage.getItem(
            "paperSuccess"
          )
        );

        setEditingPaper(null);

        fetchPapers();

      } catch {

        toast.error(
          "Update Failed"
        );
      }
    };

  const handleQuestionChange =
    (
      index,
      field,
      value
    ) => {

      const updatedQuestions =
        [...editData.questions];

      updatedQuestions[index][field] =
        value;

      setEditData({
        ...editData,
        questions:
          updatedQuestions,
      });
    };

  const addQuestion =
    () => {

      setEditData({

        ...editData,

        questions: [

          ...editData.questions,

          {
            questionId:
              `Q${editData.questions.length + 1}`,

            text: "",

            topic: "",

            marks: 0,
          },
        ],
      });
    };

  const deleteQuestion =
    (index) => {

      const updatedQuestions =
        editData.questions.filter(
          (_, i) =>
            i !== index
        );

      setEditData({
        ...editData,
        questions:
          updatedQuestions,
      });
    };
    const calculateTotalMarks =
  (questions = []) => {

    let total = 0;

    const groupedOptional =
      {};

    questions.forEach(
      (question) => {

        const marks =
          Number(
            question.marks || 0
          );

        if (
          question.optionalQuestion
        ) {

          const parent =
            question.parentQuestion;

          if (
            !groupedOptional[parent]
          ) {

            groupedOptional[parent] =
              [];
          }

          groupedOptional[parent]
            .push(marks);

        } else {

          total += marks;
        }
      }
    );

    Object.values(
      groupedOptional
    ).forEach((marksList) => {

      total += Math.max(
        ...marksList
      );
    });

    return total;
};
  return (

    <div className="analysis-page">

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

      <div className="analysis-header">

        <h1>
          Uploaded Papers
        </h1>

      </div>

      <div className="papers-grid">

        {papers.length === 0 ? (

          <div className="empty-papers">

            No Papers Uploaded Yet

          </div>

        ) : (

          papers.map((paper) => (

            <div
              className="paper-analysis-card"
              key={paper.paperId}
            >

              {editingPaper ===
              paper.paperId ? (

                <>

                  <input
                    className="edit-input"
                    value={
                      editData.subject
                    }
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        subject:
                          e.target.value,
                      })
                    }
                  />

                  <input
                    className="edit-input"
                    type="number"
                    value={
                      editData.internalNo
                    }
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        internalNo:
                          e.target.value,
                      })
                    }
                  />

                </>

              ) : (

                <>

                  <h2>
                    {paper.subject}
                  </h2>

                  <p>
                    Paper ID:
                    {" "}
                    {paper.paperId}
                  </p>

                  <p>
                    Internal:
                    {" "}
                    {paper.internalNo}
                  </p>

                </>

              )}

              <p>
                Questions:
{" "}
{paper.questions?.length}

<br />

Total Marks:
{" "}
{
  calculateTotalMarks(
    paper.questions
  )
}
              </p>

              <div className="question-list">

                {(editingPaper ===
                paper.paperId
                  ? editData.questions
                  : paper.questions
                )?.map(
                  (
                    question,
                    index
                  ) => (

                    <div
                      className="question-item"
                      key={index}
                    >

                      {editingPaper ===
                      paper.paperId ? (

                        <>

                          <input
                            className="edit-input"
                            value={
                              question.questionId
                            }
                            onChange={(e) =>
                              handleQuestionChange(
                                index,
                                "questionId",
                                e.target.value
                              )
                            }
                          />

                          <textarea
                            className="edit-textarea"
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
                          />

                     <div className="question-edit-grid">

  <input
    className="edit-input"
    placeholder="Section / Module"
    value={
      question.section || ""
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
    className="edit-input"
    placeholder="Group Name"
    value={
      question.groupName || ""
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
    className="edit-input"
    placeholder="Sub Question"
    value={
      question.subQuestionId || ""
    }
    onChange={(e) =>
      handleQuestionChange(
        index,
        "subQuestionId",
        e.target.value
      )
    }
  />

  <input
    className="edit-input"
    placeholder="Parent Question"
    value={
      question.parentQuestion || ""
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
    className="edit-input"
    placeholder="Topic"
    value={
      question.topic || ""
    }
    onChange={(e) =>
      handleQuestionChange(
        index,
        "topic",
        e.target.value
      )
    }
  />

  <input
    className="edit-input"
    type="number"
    placeholder="Marks"
    value={
      question.marks || 0
    }
    onChange={(e) =>
      handleQuestionChange(
        index,
        "marks",
        Number(
          e.target.value
        )
      )
    }
  />

  <input
    className="edit-input"
    type="number"
    placeholder="Max Attempt"
    value={
      question.maxAttempt || 1
    }
    onChange={(e) =>
      handleQuestionChange(
        index,
        "maxAttempt",
        Number(
          e.target.value
        )
      )
    }
  />

  <select
    className="edit-input"
    value={
      question.questionType ||
      "THEORY"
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

</div>
 <label className="optional-check">

  <input
    type="checkbox"
    checked={
      question.optionalQuestion ||
      false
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

                          <button
                            className="delete-question-btn"
                            onClick={() =>
                              deleteQuestion(
                                index
                              )
                            }
                          >
                            Delete Question
                          </button>

                        </>

                      ) : (

                        <>

                          <div className="question-heading">

  <h2>

    {question.section}

    {" | "}

    {question.groupName}

  </h2>

  <h3>

    {question.questionId}

    {
      question.subQuestionId &&
      ` (${question.subQuestionId})`
    }

  </h3>

</div>
{
  question.optionalQuestion && (

    <div className="optional-badge">

      Optional With:
      {" "}
      {question.parentQuestion}

    </div>
  )
}
<div className="question-extra">

  <span>
    Type:
    {" "}
    {question.questionType}
  </span>

  <span>
    Max Attempt:
    {" "}
    {question.maxAttempt}
  </span>

</div>

                          <p>
                            {
                              question.text
                            }
                          </p>

                          <div className="question-meta">

                            <span>
                              Topic:
                              {" "}
                              {
                                question.topic
                              }
                            </span>

                            <span>
                              Marks:
                              {" "}
                              {
                                question.marks
                              }
                            </span>

                          </div>

                        </>

                      )}

                    </div>
                  )
                )}

              </div>

              <div className="paper-actions">

                {editingPaper ===
                paper.paperId ? (

                  <>

                    <button
                      className="edit-btn"
                      onClick={addQuestion}
                    >
                      Add Question
                    </button>

                    <button
                      className="edit-btn"
                      onClick={() =>
                        handleUpdate(
                          paper
                        )
                      }
                    >
                      Save
                    </button>

                  </>

                ) : (

                  <button
                    className="edit-btn"
                    onClick={() =>
                      handleEdit(
                        paper
                      )
                    }
                  >
                    Edit
                  </button>

                )}

                <button
                  className="delete-btn"
                  onClick={() =>
                    handleDelete(
                      paper.paperId
                    )
                  }
                >
                  Delete
                </button>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default
UploadedPaperAnalysis;