import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

import './App.css'

class App extends Component {
  state = {
    userInput: '',
    userInputsList: [],
  }

  onChangeInput = event => {
    this.setState({
      userInput: event.target.value,
    })
  }

  onAddUserInput = event => {
    event.preventDefault()

    const {userInput} = this.state

    if (userInput !== '') {
      const newInput = {
        id: uuidv4(),
        text: userInput,
      }

      this.setState(prevState => ({
        userInputsList: [...prevState.userInputsList, newInput],
        userInput: '',
      }))
    }
  }

  renderNoInputsView = () => (
    <div className="no-inputs-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-user-inputs-img.png"
        alt="no user inputs"
        className="no-inputs-image"
      />
    </div>
  )

  renderInputsList = () => {
    const {userInputsList} = this.state

    return (
      <ul className="inputs-list">
        {userInputsList.map(eachItem => (
          <li key={eachItem.id} className="list-item">
            <p className="input-text">
              {eachItem.text}: {eachItem.text.length}
            </p>
          </li>
        ))}
      </ul>
    )
  }

  render() {
    const {userInput, userInputsList} = this.state

    return (
      <div className="app-container">
        <div className="counter-container">
          <div className="left-container">
            <h1 className="heading">Count the characters like a Boss...</h1>

            {userInputsList.length === 0
              ? this.renderNoInputsView()
              : this.renderInputsList()}
          </div>

          <div className="right-container">
            <h1 className="right-heading">Character Counter</h1>

            <form className="input-form" onSubmit={this.onAddUserInput}>
              <input
                type="text"
                placeholder="Enter the Characters here"
                className="input-element"
                value={userInput}
                onChange={this.onChangeInput}
              />

              <button type="submit" className="add-button">
                Add
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }
}

export default App
