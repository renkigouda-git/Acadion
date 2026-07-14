import {
  useEffect,
  useState
} from "react";

import toast from "react-hot-toast";

import {
  getStudents
} from "../../services/adminService";

import {
  getAllPapers
} from "../../services/paperService";

import {
  submitResponses
} from "../../services/responseService";

import "./ManualMarksEntry.css";

function ManualMarksEntry() {

  const [students, setStudents] =
    useState([]);

  const [papers, setPapers] =
    useState([]);

  const [selectedStudent,
    setSelectedStudent] =
      useState("");

  const [selectedPaper,
    setSelectedPaper] =
      useState("");

  const [selectedPaperData,
    setSelectedPaperData] =
      useState(null);

  const [responses,
    setResponses] =
      useState([]);

  const [loading,
    setLoading] =
      useState(false);

  useEffect(() => {

    fetchStudents();

    fetchPapers();

  }, []);

  const fetchStudents =
    async () => {

      try {

        const data =
          await getStudents();

        setStudents(data);

      } catch (error) {

        toast.error(
          "Failed to load students"
        );
      }
    };

  const fetchPapers =
    async () => {

      try {

        const data =
          await getAllPapers();

        setPapers(data);

      } catch (error) {

        toast.error(
          "Failed to load papers"
        );
      }
    };

  const handlePaperSelect =
    (paperId) => {

      setSelectedPaper(paperId);

      const paper =
        papers.find(
          (p) =>
            p.paperId === paperId
        );

      setSelectedPaperData(
        paper
      );

      if (!paper) {
        return;
      }

      const formattedResponses =
        paper.questions.map(
          (question) => ({

            questionId:
              question.questionId,

            question:
              question.text,

            topic:
              question.topic,

            maxMarks:
              question.marks,

            marksObtained: "",

            feedback: "",

            answer:
              "Offline Written Exam",
          })
        );

      setResponses(
        formattedResponses
      );
    };

  const handleMarksChange =
    (
      index,
      field,
      value
    ) => {

      const updated =
        [...responses];

      updated[index][field] =
        value;

      setResponses(updated);
    };

  const handleSave =
    async () => {

      try {

        if (
          !selectedStudent
        ) {

          toast.error(
            "Select student"
          );

          return;
        }

        if (
          !selectedPaper
        ) {

          toast.error(
            "Select paper"
          );

          return;
        }

        setLoading(true);

        const payload = {

          usn:
            selectedStudent,

          paperId:
            selectedPaper,

          responses:
            responses.map(
              (response) => ({

                questionId:
                  response.questionId,

                answer:
                  response.answer,

                marksObtained:
                  Number(
                    response.marksObtained
                  ),
              })
            ),
        };

        await submitResponses(
          payload
        );

        toast.success(
          "Marks Saved Successfully"
        );

        setSelectedStudent("");

        setSelectedPaper("");

        setResponses([]);

        setSelectedPaperData(
          null
        );

      } catch (error) {

        console.log(error);

        toast.error(
          error.response?.data ||
          "Failed to save marks"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div className="manual-page">

      <div className="manual-header">

        <h1>
          Manual Marks Entry
        </h1>

        <p>
          Evaluate offline written
          exams question-wise.
        </p>

      </div>

      <div className="manual-container">

        <div className="manual-top">

          <select
            value={selectedStudent}
            onChange={(e) =>
              setSelectedStudent(
                e.target.value
              )
            }
          >

            <option value="">
              Select Student
            </option>

            {students.map(
              (student) => (

                <option
                  key={student.usn}
                  value={student.usn}
                >
                  {student.name}
                  {" - "}
                  {student.usn}
                </option>
              )
            )}

          </select>

          <select
            value={selectedPaper}
            onChange={(e) =>
              handlePaperSelect(
                e.target.value
              )
            }
          >

            <option value="">
              Select Paper
            </option>

            {papers.map(
              (paper) => (

                <option
                  key={paper.paperId}
                  value={paper.paperId}
                >
                  {paper.subject}
                  {" - "}
                  {paper.paperId}
                </option>
              )
            )}

          </select>

        </div>

        {selectedPaperData && (

          <div className="paper-info">

            <h2>
              {
                selectedPaperData.subject
              }
            </h2>

            <p>
              Internal:
              {" "}
              {
                selectedPaperData.internalNo
              }
            </p>

          </div>
        )}

        <div className="questions-list">

          {responses.map(
            (
              response,
              index
            ) => (

              <div
                className="question-card"
                key={index}
              >

                <div className="question-top">

                  <h3>
                    {
                      response.questionId
                    }
                  </h3>

                  <span>
                    Max:
                    {" "}
                    {
                      response.maxMarks
                    }
                  </span>

                </div>

                <p className="question-text">

                  {
                    response.question
                  }

                </p>

                <div className="question-topic">

                  {
                    response.topic
                  }

                </div>

                <input
                  type="number"
                  placeholder="Enter Marks"
                  value={
                    response.marksObtained
                  }
                  onChange={(e) =>
                    handleMarksChange(
                      index,
                      "marksObtained",
                      e.target.value
                    )
                  }
                />

                <textarea
                  placeholder="Feedback"
                  value={
                    response.feedback
                  }
                  onChange={(e) =>
                    handleMarksChange(
                      index,
                      "feedback",
                      e.target.value
                    )
                  }
                />

              </div>
            )
          )}

        </div>

        {responses.length > 0 && (

          <button
            className="save-btn"
            onClick={handleSave}
          >

            {loading
              ? "Saving..."
              : "Save Evaluation"}

          </button>
        )}

      </div>

    </div>
  );
}

export default ManualMarksEntry;