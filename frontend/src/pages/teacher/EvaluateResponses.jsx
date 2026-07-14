import {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import toast from "react-hot-toast";

import {
  getAllResponses,
  evaluateResponse
} from "../../services/evaluationService";

import "./EvaluateResponses.css";

function EvaluateResponses() {

  const navigate =
    useNavigate();

  const [
    responses,
    setResponses
  ] = useState([]);

  const [
    selectedStudent,
    setSelectedStudent
  ] = useState(null);

  const [
    selectedPaper,
    setSelectedPaper
  ] = useState(null);

  const [
    marks,
    setMarks
  ] = useState({});

  const [
    feedbacks,
    setFeedbacks
  ] = useState({});

  useEffect(() => {

    fetchResponses();

  }, []);

  const fetchResponses =
    async () => {

      try {

        const data =
          await getAllResponses();

        setResponses(data);

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to load responses"
        );
      }
    };

  const uniqueStudents = [

    ...new Map(

      responses.map(
        (response) => [

          response.usn,

          {
            usn:
              response.usn,
          },
        ]
      )

    ).values(),
  ];

  const studentResponses =
    responses.filter(
      (response) =>

        response.usn ===
        selectedStudent
    );

  const handleEvaluate =
    async (
      responseId,
      questionId
    ) => {

      try {

        const payload = {

          responseId,

          questionId,

          marksObtained:
            Number(
              marks[
                `${responseId}-${questionId}`
              ]
            ),

          feedback:
            feedbacks[
              `${responseId}-${questionId}`
            ],

          evaluatedBy:
            localStorage.getItem(
              "name"
            ),
        };

        const updatedResponse =
  await evaluateResponse(
    payload
  );

setResponses(

  responses.map((response) =>

    response.id ===
    updatedResponse.id

      ? updatedResponse

      : response
  )
);

setSelectedPaper(
  updatedResponse
);

toast.success(
  "Evaluation Saved Successfully"
);

      } catch (error) {

        console.log(error);

        toast.error(
          "Evaluation Failed"
        );
      }
    };

  return (

    <div className="evaluate-page">

      <button
        className="back-btn"
        onClick={() =>
          navigate(
            "/teacher/dashboard"
          )
        }
      >
        ← Back To Dashboard
      </button>

      <div className="evaluate-header">

        <h1>
          Evaluate Student Responses
        </h1>

        <p>
          Select student and
          evaluate submitted papers.
        </p>

      </div>

      <div className="student-response-grid">

        <div className="student-list-panel">

          <h2>
            Students
          </h2>

          <div className="student-list">

            {uniqueStudents.map(
              (student) => (

                <div
                  key={
                    student.usn
                  }

                  className={`student-item ${
                    selectedStudent ===
                    student.usn
                      ? "active"
                      : ""
                  }`}

                  onClick={() => {

                    setSelectedStudent(
                      student.usn
                    );

                    setSelectedPaper(
                      null
                    );
                  }}
                >

                  <h3>
                    {
                      student.usn
                    }
                  </h3>

                  <p>
                    Attended Papers:
                    {" "}

                    {
                      responses.filter(
                        (response) =>

                          response.usn ===
                          student.usn
                      ).length
                    }

                  </p>

                </div>
              )
            )}

          </div>

        </div>

        <div className="evaluation-panel">

          {!selectedStudent ? (

            <div className="empty-state">

              Select Student

            </div>

          ) : !selectedPaper ? (

            <>

              <div className="selected-top">

                <h2>
                  {
                    selectedStudent
                  }
                </h2>

              </div>

              <div className="papers-table-wrapper">

                <table className="papers-table">

                  <thead>

                    <tr>

                      <th>
                        USN
                      </th>

                      <th>
                        Paper ID
                      </th>

                      <th>
                        Questions
                      </th>

                      <th>
                        Status
                      </th>

                      <th>
                        Action
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {studentResponses.map(
                      (response) => (

                        <tr
                          key={response.id}
                        >

                          <td>
                            {
                              response.usn
                            }
                          </td>

                          <td>
                            {
                              response.paperId
                            }
                          </td>

                          <td>
                            {
                              response.responses
                                ?.length
                            }
                          </td>

                          <td>

                            <span
  className={`status-badge ${
    response.evaluationCompleted
      ? "evaluated"
      : "submitted"
  }`}
>

  {
    response.evaluationCompleted
      ? "Evaluated"
      : "Submitted"
  }

</span>

                          </td>

                          <td>

                            <button
  className="evaluate-btn"

  disabled={
    response.evaluationCompleted
  }

  onClick={() =>
    setSelectedPaper(response)
  }
>

  {
    response.evaluationCompleted
      ? "Already Evaluated"
      : "Evaluate"
  }

</button>

                          </td>

                        </tr>
                      )
                    )}

                  </tbody>

                </table>

              </div>

            </>

          ) : (

            <>

              <div className="selected-top">

                <div>

                  <h2>
                    {
                      selectedPaper.usn
                    }
                  </h2>

                  <p>
                    Paper:
                    {" "}
                    {
                      selectedPaper.paperId
                    }
                  </p>

                </div>

                <button
                  className="back-small-btn"
                  onClick={() =>
                    setSelectedPaper(
                      null
                    )
                  }
                >
                  ← Back
                </button>

              </div>

              {selectedPaper.responses.map(
                (answer) => (

                  <div
                    className="answer-box"
                    key={
                      answer.questionId
                    }
                  >

                    <div className="answer-meta">

                      <strong>
                        {
                          answer.questionId
                        }
                      </strong>

                      <span>
                        {
                          answer.topic
                        }
                      </span>

                      <span>
                        Max:
                        {" "}
                        {
                          answer.maxMarks
                        }
                      </span>

                    </div>

                    <p>
                      {
                        answer.answer
                      }
                    </p>

                    <div className="evaluation-form">

                      <input
                        type="number"
                        placeholder="Enter Marks"
                        onChange={(e) =>
                          setMarks({
                            ...marks,
                            [`${selectedPaper.id}-${answer.questionId}`]:
                              e.target.value,
                          })
                        }
                      />

                      <textarea
                        placeholder="Write Feedback"
                        onChange={(e) =>
                          setFeedbacks({
                            ...feedbacks,
                            [`${selectedPaper.id}-${answer.questionId}`]:
                              e.target.value,
                          })
                        }
                      />

                      <button
                        onClick={() =>
                          handleEvaluate(
                            selectedPaper.id,
                            answer.questionId
                          )
                        }
                      >
                        Save Evaluation
                      </button>

                    </div>

                  </div>
                )
              )}

            </>
          )}

        </div>

      </div>

    </div>
  );
}

export default EvaluateResponses;