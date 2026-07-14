import {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import toast from "react-hot-toast";

import {
  getAllPapers
} from "../../services/paperService";

import {
  getStudentResults
} from "../../services/responseService";

import "./AvailableExams.css";

function AvailableExams() {

  const navigate =
    useNavigate();

  const [
    papers,
    setPapers
  ] = useState([]);

  const [
    submittedPapers,
    setSubmittedPapers
  ] = useState([]);

  useEffect(() => {

    fetchPapers();

    fetchSubmittedPapers();

  }, []);

  const fetchPapers =
    async () => {

      try {

        const data =
          await getAllPapers();

        setPapers(data);

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to load exams"
        );
      }
    };

  const fetchSubmittedPapers =
    async () => {

      try {

        const usn =
          localStorage.getItem(
            "usn"
          );

        if (!usn) {
          return;
        }

        const data =
          await getStudentResults(
            usn
          );

        setSubmittedPapers(

          data.map(
            (item) =>
              item.paperId
          )

        );

      } catch (error) {

        console.log(error);
      }
    };

  return (

    <div className="exam-page">

      <div className="exam-header">

        <h1>
          Available Exams
        </h1>

        <p>
          Select an exam to attend.
        </p>

      </div>

      <div className="exam-grid">

        {papers.map((paper) => (

          <div
            className="exam-card"
            key={paper.paperId}
          >

            <h2>
              {paper.subject}
            </h2>

            <p>
              Internal:
              {" "}
              {paper.internalNo}
            </p>

            <span>
              Questions:
              {" "}
              {
                paper.questions
                  ?.length
              }
            </span>

            {submittedPapers.includes(
              paper.paperId
            ) ? (

              <button
                className="submitted-btn"
                disabled
              >
                Already Submitted
              </button>

            ) : (

              <button
                onClick={() =>

                  navigate(
                    `/student/attend/${paper.paperId}`
                  )

                }
              >
                Attend Exam
              </button>

            )}

          </div>

        ))}

      </div>

    </div>
  );
}

export default AvailableExams;