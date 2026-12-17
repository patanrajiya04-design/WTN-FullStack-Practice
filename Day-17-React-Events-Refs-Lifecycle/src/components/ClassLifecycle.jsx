import { Component } from "react";

// Exercise 3: the three lifecycle methods of a CLASS component.
class ClassLifecycle extends Component {
  state = { count: 0 };

  componentDidMount() {                 // runs ONCE, after the first render
    this.props.log("class: componentDidMount - component is on the screen");
  }
  componentDidUpdate(prevProps, prevState) {   // runs after EVERY change of state or props
    if (prevState.count !== this.state.count) {
      this.props.log(`class: componentDidUpdate - count changed ${prevState.count} -> ${this.state.count}`);
    }
  }
  componentWillUnmount() {              // runs ONCE, just before the component is removed
    this.props.log("class: componentWillUnmount - cleaning up");
  }

  render() {
    return (
      <div className="card">
        <h3>Class component</h3>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>Count: {this.state.count}</button>
      </div>
    );
  }
}
export default ClassLifecycle;
