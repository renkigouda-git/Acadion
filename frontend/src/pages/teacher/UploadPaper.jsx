import {
  useState
} from "react";

import toast from "react-hot-toast";

import {
  useNavigate
} from "react-router-dom";

import {
  uploadPaper
} from "../../services/teacherService";

import "./UploadPaper.css";

function UploadPaper() {

  const navigate =
    useNavigate();

  const [file, setFile] =
    useState(null);

  const [paperId,
    setPaperId] =
      useState("");

  const [subject,
    setSubject] =
      useState("");

  const [internalNo,
    setInternalNo] =
      useState("");

  const [loading,
    setLoading] =
      useState(false);

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      if (!file) {

        toast.error(
          "Select file"
        );

        return;
      }

      try {

        setLoading(true);

        const formData =
          new FormData();

        formData.append(
          "file",
          file
        );

        formData.append(
          "paperId",
          paperId
        );

        formData.append(
          "subject",
          subject
        );

        formData.append(
          "internalNo",
          internalNo
        );

        await uploadPaper(
          formData
        );

        toast.success(
          "Paper Uploaded Successfully"
        );

        setTimeout(() => {

          navigate(
            "/teacher/paper-analysis"
          );

        }, 1500);

      } catch (error) {

        toast.error(
          "Upload Failed"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div className="upload-page">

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

      <div className="upload-card">

        <h1>
          Upload Question Paper
        </h1>

        <p>
          Upload PDF or image
          question papers.
        </p>

        <form
          onSubmit={handleSubmit}
          className="upload-form"
        >

          <input
            type="text"
            placeholder="Paper ID"
            value={paperId}
            onChange={(e) =>
              setPaperId(
                e.target.value
              )
            }
            required
          />

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) =>
              setSubject(
                e.target.value
              )
            }
            required
          />

          <input
            type="number"
            placeholder="Internal No"
            value={internalNo}
            onChange={(e) =>
              setInternalNo(
                e.target.value
              )
            }
            required
          />

          <input
            type="file"
           accept=".pdf,.doc,.docx,image/*"
            onChange={(e) =>
              setFile(
                e.target.files[0]
              )
            }
            required
          />

          <button type="submit">

            {loading
              ? "Uploading..."
              : "Upload Paper"}

          </button>

        </form>

      </div>

    </div>
  );
}

export default UploadPaper;