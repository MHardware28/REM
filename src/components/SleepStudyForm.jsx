import { useState } from "react";

// defines sleep and study form component
function SleepStudyForm(props) {
  // store the form information
  const [date, setDate] = useState(
  new Date().toLocaleDateString("en-CA")
);
  const [sleep, setSleep] = useState("");
  const [study, setStudy] = useState("");
  const [subject, setSubject] = useState("");

  // store error messages for each field
  const [errors, setErrors] = useState({});

  // runs when the form is submitted
  function handleSubmit(event) {
    event.preventDefault();

    // starts with no errors
    let newErrors = {};

    //gets todays date again to compare it to the date inputted by the user
    const today = new Date().toLocaleDateString("en-CA");

    // checks to see if the date is valid and if it is in the future or if there is already an entry for that date
    if (!date) {
      newErrors.date = "Please select a date.";
    } else if (date > today) {
      newErrors.date = "Date cannot be in the future.";
    } else if (props.entries.some((entry) => entry.date === date)) {
      newErrors.date = "You have already logged an entry for this date.";
    }

    // check sleep hours to see if its valid and to see if a value is even there
    if (sleep === "") {
      newErrors.sleep = "Please enter your sleep hours.";
    } else if (Number(sleep) < 0 || Number(sleep) > 24) {
      newErrors.sleep = "Sleep hours must be between 0 and 24.";
    }

    // checks study hours to see if its valid and to see if a value is even there
    if (study === "") {
      newErrors.study = "Please enter your study hours.";
    } else if (Number(study) < 0 || Number(study) > 24) {
      newErrors.study = "Study hours must be between 0 and 24.";
    }

    // checks to see if subject is provided
    if (!subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    // display errors if any fields are invalid
    setErrors(newErrors);

    // stops if there are errors
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // create a new entry
    const newEntry = {
      id: Date.now(),
      date: date,
      sleep: Number(sleep),
      study: Number(study),
      subject: subject.trim()
    };

    // sends the new entry to App
    props.onAddEntry(newEntry);

    // clears the form
    setSleep("");
    setStudy("");
    setSubject("");
    setErrors({});
  }

  // returns the form
  return (
    <article className="box form-box">
      <h2>Log Your Day</h2>

      <form onSubmit={handleSubmit} noValidate>

        {/* date input */}
        <label>
          Date:
          <input
            type="date"
            value={date}
            className={errors.date ? "input-error" : ""}
            onChange={(event) => {
              setDate(event.target.value);
              setErrors({ ...errors, date: "" });
            }}
          />
          {errors.date && (
            <span className="error-message">{errors.date}</span>
          )}
        </label>

        {/* sleep hours input */}
        <label>
          Hours slept:
          <input
            type="number"
            min="0"
            max="24"
            step="0.5"
            value={sleep}
            className={errors.sleep ? "input-error" : ""}
            onChange={(event) => {
              setSleep(event.target.value);
              setErrors({ ...errors, sleep: "" });
            }}
          />
          {errors.sleep && (
            <span className="error-message">{errors.sleep}</span>
          )}
        </label>

        {/* study hours input */}
        <label>
          Hours studied:
          <input
            type="number"
            min="0"
            step="0.5"
            value={study}
            className={errors.study ? "input-error" : ""}
            onChange={(event) => {
              setStudy(event.target.value);
              setErrors({ ...errors, study: "" });
            }}
          />
          {errors.study && (
            <span className="error-message">{errors.study}</span>
          )}
        </label>

        {/* subject input */}
        <label>
          Subject:
          <input
            type="text"
            value={subject}
            className={errors.subject ? "input-error" : ""}
            onChange={(event) => {
              setSubject(event.target.value);
              setErrors({ ...errors, subject: "" });
            }}
            placeholder="Example: Front End Web Development"
          />
          {errors.subject && (
            <span className="error-message">{errors.subject}</span>
          )}
        </label>

        {/* save entry button */}
        <button type="submit">Save Entry</button>

      </form>
    </article>
  );
}

// make SleepStudyForm available to other files
export default SleepStudyForm;


