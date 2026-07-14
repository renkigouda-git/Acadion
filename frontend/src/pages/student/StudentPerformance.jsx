import {
  useEffect,
  useState
} from "react";

import toast from "react-hot-toast";

import {
  getStudentTrend
} from "../../services/analyticsService";

import "./StudentPerformance.css";

function StudentPerformance() {

  const [
    analytics,
    setAnalytics
  ] = useState(null);

  useEffect(() => {

    loadPerformance();

  }, []);

  const loadPerformance =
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
          await getStudentTrend(
            usn
          );

        console.log(data);

        setAnalytics(data);

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to load analytics"
        );
      }
    };

  return (

    <div className="performance-page">

      <div className="performance-header">

        <h1>
          Student Performance
        </h1>

        <p>
          Analyze your academic
          progress and predictions.
        </p>

      </div>

      {analytics && (

        <div className="performance-content">

          <div className="performance-card">

            <h2>
              Overall Summary
            </h2>

            <div className="summary-item">

              <span>
                USN
              </span>

              <strong>
                {analytics.usn}
              </strong>

            </div>

            <div className="summary-item">

              <span>
                Total Exams
              </span>

              <strong>
                {
                  analytics.trend?.length
                }
              </strong>

            </div>

            <div className="summary-item">

              <span>
                Performance Trend
              </span>

              <strong>
                {
                  analytics.direction
                }
              </strong>

            </div>

          </div>

          <div className="performance-card">

            <h2>
              Exam History
            </h2>

            <div className="history-list">

              {analytics.trend?.map(
                (exam, index) => (

                  <div
                    className="history-item"
                    key={index}
                  >

                    <div>

                      <span>
                        {
                          exam.paperId
                        }
                      </span>

                      <small>
                        {
                          exam.submittedAt
                        }
                      </small>

                    </div>

                    <strong>

                      {
                        exam.percentage
                      }
                      %

                    </strong>

                  </div>
                )
              )}

            </div>

          </div>

          <div className="performance-card">

            <h2>
              Prediction Insights
            </h2>

            <div className="history-list">

              {analytics.trend?.map(
                (exam, index) => (

                  <div
                    className="history-item"
                    key={index}
                  >

                    <div>

                      <span>
                        {
                          exam.paperId
                        }
                      </span>

                      <small>
                        {
                          exam.riskLevel
                        }
                      </small>

                    </div>

                    <strong>

                      {
                        exam.predictedScore
                      }

                    </strong>

                  </div>
                )
              )}

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default StudentPerformance;