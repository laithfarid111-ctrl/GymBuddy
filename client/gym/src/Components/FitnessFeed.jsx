import React, { useState } from "react";
import "./FitnessFeed.css";
import CommunityFeed from "./CommunityFeed";
import CreatePost from "./CreatePost";
const workouts = [
  // MALE WORKOUTS
  {
    id: 1,
    gender: "MALE",
    muscle: "CHEST",
    name: "Barbell Bench Press",
    sets: "3 Sets × 12 Reps",
    equipment: "Barbell",
    image: "https://images.pexels.com/photos/3837781/pexels-photo-3837781.jpeg",
  },
  {
    id: 2,
    gender: "MALE",
    muscle: "BACK",
    name: "Lat Pulldown",
    sets: "3 Sets × 12 Reps",
    equipment: "Cable Machine",
    image:
      "https://images.pexels.com/photos/29773582/pexels-photo-29773582.jpeg",
  },
  {
    id: 3,
    gender: "MALE",
    muscle: "BICEPS",
    name: "Dumbbell Biceps Curl",
    sets: "3 Sets × 12 Reps",
    equipment: "Dumbbells",
    image: "https://images.pexels.com/photos/7289248/pexels-photo-7289248.jpeg",
  },
  {
    id: 4,
    gender: "MALE",
    muscle: "TRICEPS",
    name: "Cable Triceps Pushdown",
    sets: "3 Sets × 12 Reps",
    equipment: "Cable Machine",
    image:
      "https://images.pexels.com/photos/13616290/pexels-photo-13616290.jpeg",
  },
  {
    id: 5,
    gender: "MALE",
    muscle: "SHOULDER",
    name: "Dumbbell Shoulder Press",
    sets: "3 Sets × 10 Reps",
    equipment: "Dumbbells",
    image: "https://images.pexels.com/photos/7289231/pexels-photo-7289231.jpeg",
  },
  {
    id: 6,
    gender: "MALE",
    muscle: "LEG",
    name: "Barbell Squat",
    sets: "4 Sets × 10 Reps",
    equipment: "Barbell",
    image:
      "https://images.pexels.com/photos/20240040/pexels-photo-20240040.jpeg",
  },

  // FEMALE WORKOUTS
  {
    id: 7,
    gender: "FEMALE",
    muscle: "CHEST",
    name: "Dumbbell Chest Press",
    sets: "3 Sets × 12 Reps",
    equipment: "Dumbbells",
    image: "https://images.pexels.com/photos/3837781/pexels-photo-3837781.jpeg",
  },
  {
    id: 8,
    gender: "FEMALE",
    muscle: "BACK",
    name: "Seated Cable Row",
    sets: "3 Sets × 12 Reps",
    equipment: "Cable Machine",
    image:
      "https://images.pexels.com/photos/29773582/pexels-photo-29773582.jpeg",
  },
  {
    id: 9,
    gender: "FEMALE",
    muscle: "BICEPS",
    name: "Dumbbell Biceps Curl",
    sets: "3 Sets × 12 Reps",
    equipment: "Dumbbells",
    image: "https://images.pexels.com/photos/7289248/pexels-photo-7289248.jpeg",
  },
  {
    id: 10,
    gender: "FEMALE",
    muscle: "TRICEPS",
    name: "Cable Triceps Pushdown",
    sets: "3 Sets × 12 Reps",
    equipment: "Cable Machine",
    image:
      "https://images.pexels.com/photos/13616290/pexels-photo-13616290.jpeg",
  },
  {
    id: 11,
    gender: "FEMALE",
    muscle: "SHOULDER",
    name: "Dumbbell Shoulder Press",
    sets: "3 Sets × 10 Reps",
    equipment: "Dumbbells",
    image: "https://images.pexels.com/photos/7289231/pexels-photo-7289231.jpeg",
  },
  {
    id: 12,
    gender: "FEMALE",
    muscle: "LEG",
    name: "Goblet Squat",
    sets: "4 Sets × 12 Reps",
    equipment: "Dumbbell",
    image:
      "https://images.pexels.com/photos/20240040/pexels-photo-20240040.jpeg",
  },
];

function FitnessFeed() {
  const [muscle, setMuscle] = useState("");
  const [gender, setGender] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // Select only one gender
  const handleGenderChange = (selectedGender) => {
    setGender((previous) =>
      previous === selectedGender ? "" : selectedGender,
    );

    setResult(null);
    setError("");
  };

  // Find the exact workout
  const handleSubmit = (e) => {
    e.preventDefault();

    setResult(null);
    setError("");

    if (!muscle || !gender) {
      setError("Please select a muscle and your gender.");
      return;
    }

    const selectedWorkout = workouts.find(
      (workout) => workout.muscle === muscle && workout.gender === gender,
    );

    if (selectedWorkout) {
      setResult(selectedWorkout);
    } else {
      setError("No workout found. Please try again.");
    }
  };

  return (
    <div className="fitness-feed">
      {/* Welcome Section */}
      <section className="welcome-section">
        <h1>Welcome to GymBuddy</h1>
        <p>Your fitness journey starts here!</p>
      </section>

      {/* Workout Section */}
      <section className="workouts-section">
        <div className="workouts-heading">
          <h2>Find Your Workout</h2>
          <p>Select your muscle group and gender to find your exercise.</p>
        </div>

        {/* Selection Form */}
        <form className="workout-form" onSubmit={handleSubmit}>
          {/* Muscle Selection */}
          <div className="form-group">
            <label htmlFor="muscle">Select Muscle Group</label>

            <select
              id="muscle"
              value={muscle}
              onChange={(e) => {
                setMuscle(e.target.value);
                setResult(null);
                setError("");
              }}
            >
              <option value="">Choose a muscle</option>
              <option value="CHEST">Chest</option>
              <option value="BACK">Back</option>
              <option value="BICEPS">Biceps</option>
              <option value="TRICEPS">Triceps</option>
              <option value="SHOULDER">Shoulder</option>
              <option value="LEG">Leg</option>
            </select>
          </div>

          {/* Gender Selection */}
          <div className="form-group">
            <label>Select Your Gender</label>

            <div className="gender-options">
              <label
                className={`gender-option ${
                  gender === "MALE" ? "selected" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={gender === "MALE"}
                  onChange={() => handleGenderChange("MALE")}
                />
                <span>Male</span>
              </label>

              <label
                className={`gender-option ${
                  gender === "FEMALE" ? "selected" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={gender === "FEMALE"}
                  onChange={() => handleGenderChange("FEMALE")}
                />
                <span>Female</span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" className="show-workout-button">
            SHOW WORKOUT
          </button>

          {error && <p className="workout-error">{error}</p>}
        </form>

        {/* Workout Result */}
        {result && (
          <div className="workout-result" key={result.id}>
            <div className="result-image-container">
              <img
                src={result.image}
                alt={result.name}
                className="result-image"
                onError={(e) => {
                  e.currentTarget.alt = "Workout image unavailable";
                }}
              />
            </div>

            <div className="result-content">
              <div className="result-tags">
                <span className="result-tag">{result.gender}</span>

                <span className="result-tag">{result.muscle}</span>
              </div>

              <h2>{result.name}</h2>

              <p>{result.sets}</p>

              <p>Equipment: {result.equipment}</p>
            </div>
          </div>
        )}
      </section>
      <CreatePost />
      <CommunityFeed />
    </div>
  );
}

export default FitnessFeed;
