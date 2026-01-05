// Write your code here
import {Component} from 'react'
import './index.css'

class ClickCounter extends Component {
  state = {count: 0}
  onIncrease = () => {
    this.setState(zero => ({count: zero.count + 1}))
  }

  render() {
    const {count} = this.state
    return (
      <div className="cont">
        <h1>
          The Button has been clicked
          <br />
         <span> {count} </span> times
        </h1>
        <p>Click the Button to increase the count!</p>
        <button type="button" onClick={this.onIncrease}>
          Click Me!
        </button>
      </div>
    )
  }
}

export default ClickCounter
