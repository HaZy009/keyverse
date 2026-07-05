import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircle,
  Home,
  Send,
  Star,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";

import Layout from "../../components/Layout/Layout";
import Button from "../../components/Button/Button";
import Toast from "../../components/Toast/Toast";

import "./Confirmation.css";

function Confirmation() {
  const navigate = useNavigate();

  const [rating, setRating] = useState(0);
  const [checkoutFeedback, setCheckoutFeedback] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [comment, setComment] = useState("");

  const [toastVisible, setToastVisible] = useState(false);

  const orderNumber = `KV-${Math.floor(100000 + Math.random() * 900000)}`;

  function handleSubmit(event) {
    event.preventDefault();

    if (rating === 0) {
      return;
    }

    setToastVisible(true);

    setTimeout(() => {
      setToastVisible(false);
    }, 2000);
  }

  function goHome() {
    navigate("/");
  }

  return (
    <Layout>
      <Toast
        visible={toastVisible}
        message="Thank you for your feedback."
        type="success"
      />

      <section className="confirmation-page">
        <div className="container confirmation-container">
          <div className="confirmation-card">
            <div className="confirmation-icon">
              <CheckCircle size={58} />
            </div>

            <h1>Thank You for Your Purchase!</h1>

            <p>
              Your digital keys are now available in your account dashboard, and
              a version has been sent to your email.
            </p>

            <span className="confirmation-order">
              Order number: <strong>{orderNumber}</strong>
            </span>

            <div className="confirmation-info">
              🎮 Instant delivery — copy your keys and start playing right away.
            </div>

            <Button icon={<Home size={18} />} onClick={goHome}>
              Back to Home
            </Button>
          </div>

          <form className="survey-card" onSubmit={handleSubmit}>
            <h2>Share Your Experience</h2>

            <div className="survey-group">
              <label>Overall satisfaction with your purchase</label>

              <div className="survey-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={star <= rating ? "active" : ""}
                    onClick={() => setRating(star)}
                    aria-label={`${star} star rating`}
                  >
                    <Star size={24} fill="currentColor" />
                  </button>
                ))}
              </div>
            </div>

            <div className="survey-group">
              <label>Was the checkout process easy?</label>

              <div className="survey-options">
                <button
                  type="button"
                  className={checkoutFeedback === "easy" ? "active" : ""}
                  onClick={() => setCheckoutFeedback("easy")}
                >
                  <ThumbsUp size={16} />
                  Yes, very easy
                </button>

                <button
                  type="button"
                  className={
                    checkoutFeedback === "could-be-better" ? "active" : ""
                  }
                  onClick={() => setCheckoutFeedback("could-be-better")}
                >
                  <ThumbsDown size={16} />
                  Could be better
                </button>
              </div>
            </div>

            <div className="survey-group">
              <label>Would you recommend KeyVerse to a friend?</label>

              <div className="survey-options">
                <button
                  type="button"
                  className={recommendation === "yes" ? "active" : ""}
                  onClick={() => setRecommendation("yes")}
                >
                  Definitely!
                </button>

                <button
                  type="button"
                  className={recommendation === "no" ? "active" : ""}
                  onClick={() => setRecommendation("no")}
                >
                  Not sure
                </button>
              </div>
            </div>

            <div className="survey-group">
              <label>
                Any additional comments? <span>(optional)</span>
              </label>

              <textarea
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Tell us what you loved or what could be improved..."
              />
            </div>

            <Button
              type="submit"
              icon={<Send size={16} />}
              disabled={rating === 0}
            >
              Submit Feedback
            </Button>

            {rating === 0 && (
              <p className="survey-hint">
                Please select a star rating to submit.
              </p>
            )}
          </form>
        </div>
      </section>
    </Layout>
  );
}

export default Confirmation;
