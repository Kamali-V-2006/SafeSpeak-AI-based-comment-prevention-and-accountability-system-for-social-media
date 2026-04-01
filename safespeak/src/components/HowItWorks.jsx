import "../styles/howitworks.css";

function HowItWorks() {
  return (
    <section className="how">

      <h2>How It Works</h2>

      <div className="steps">

        <div className="step">
          <h3>1</h3>
          <h4>Type Comment</h4>
          <p>Start typing your comment on any post</p>
        </div>

        <div className="step">
          <h3>2</h3>
          <h4>Real-Time Check</h4>
          <p>AI analyzes text for abusive language instantly</p>
        </div>

        <div className="step">
          <h3>3</h3>
          <h4>Visual Warning</h4>
          <p>Abusive words are underlined in red</p>
        </div>

        <div className="step">
          <h3>4</h3>
          <h4>Accountability</h4>
          <p>Repeated violations result in strikes</p>
        </div>

      </div>

    </section>
  );
}

export default HowItWorks;