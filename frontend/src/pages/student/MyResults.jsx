import {
  useEffect,
  useState
} from "react";

import toast from "react-hot-toast";

import {
  getStudentResults
} from "../../services/responseService";

import "./MyResults.css";

function MyResults() {

  const [
    results,
    setResults
  ] = useState([]);

  const [
    selectedResult,
    setSelectedResult
  ] = useState(null);

  const fetchResults =
    async () => {

      try {

        const usn =
          localStorage.getItem(
            "usn"
          );

        if (!usn) {

          toast.error(
            "USN not found"
          );

          return;
        }

        const data =
          await getStudentResults(
            usn
          );

        setResults(data);

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to load results"
        );
      }
    };

  useEffect(() => {

    fetchResults();

  }, []);

  return (

    <div className="results-page">

      <div className="results-header">

        <h1>
          My Results
        </h1>

        <p>
          View all attended exams,
          marks and teacher feedback.
        </p>

      </div>

      {!selectedResult ? (

        <div className="results-grid">

          {results.map((result) => (

            <div
              className="result-summary-card"
              key={result.id}
              onClick={() =>
                setSelectedResult(
                  result
                )
              }
            >

              <div className="summary-top">

                <h2>
                  {result.paperId}
                </h2>

                <span>

                  {
                    result.totalMarks
                  }

                  /

                  {
                    result.maxMarks
                  }

                </span>

              </div>

              <div className="summary-info">

                <div>

                  <small>
                    Predicted Score
                  </small>

                  <strong>
                    {
                      result.predictedScore
                    }
                  </strong>

                </div>

                <div>

                  <small>
                    Risk Level
                  </small>

                  <strong>
                    {
                      result.riskLevel
                    }
                  </strong>

                </div>

              </div>

              <button>
                View Full Result
              </button>

            </div>
          ))}

        </div>

      ) : (

        <div className="detailed-result">

          <button
            className="back-btn"
            onClick={() =>
              setSelectedResult(
                null
              )
            }
          >
            ← Back To Results
          </button>

          <div className="detail-header">

            <h2>
              {
                selectedResult.paperId
              }
            </h2>

            <span>

              {
                selectedResult.totalMarks
              }

              /

              {
                selectedResult.maxMarks
              }

            </span>

          </div>

          <div className="prediction-box">

            <div>

              <small>
                Predicted Score
              </small>

              <strong>
                {
                  selectedResult.predictedScore
                }
              </strong>

            </div>

            <div>

              <small>
                Risk Level
              </small>

              <strong>
                {
                  selectedResult.riskLevel
                }
              </strong>

            </div>

          </div>

          <div className="answers-section">

            {selectedResult.responses.map(
              (answer) => (

                <div
                  className="answer-card"
                  key={
                    answer.questionId
                  }
                >

                  <div className="answer-top">

                    <strong>

                      {
                        answer.questionId
                      }

                    </strong>

                    <span>

                      {
                        answer.marksObtained
                      }

                      /

                      {
                        answer.maxMarks
                      }

                    </span>

                  </div>

                  <p>
                    {answer.answer}
                  </p>

                  <div className="feedback-box">

                    <small>
                      Teacher Feedback
                    </small>

                    <p>
                      {
                        answer.feedback
                      }
                    </p>

                  </div>

                </div>
              )
            )}

          </div>

        </div>
      )}

    </div>
  );
}

export default MyResults;