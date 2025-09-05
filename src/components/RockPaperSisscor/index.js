import {useState} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'
import {
  AppContainer,
  Header,
  ScoreContainer,
  ScoreText,
  ScoreValue,
  ChoicesContainer,
  ChoiceButton,
  ChoiceImage,
  ResultsContainer,
  ResultCard,
  ResultText,
  PlayAgainButton,
  RulesButton,
  PopupContainer,
  RulesImage,
} from './StyledComponent'

const RockPaperSisscor = ({choicesList}) => {
  const [score, setScore] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [yourChoice, setYourChoice] = useState(null)
  const [opponentChoice, setOpponentChoice] = useState(null)
  const [result, setResult] = useState('')

  const getOpponentChoice = () =>
    choicesList[Math.floor(Math.random() * choicesList.length)]

  const getResult = (your, opponent) => {
    if (your.id === opponent.id) {
      return 'IT IS DRAW'
    }
    if (
      (your.id === 'ROCK' && opponent.id === 'SCISSORS') ||
      (your.id === 'SCISSORS' && opponent.id === 'PAPER') ||
      (your.id === 'PAPER' && opponent.id === 'ROCK')
    ) {
      return 'YOU WON'
    }
    return 'YOU LOSE'
  }

  const onClickChoice = choice => {
    const opponent = getOpponentChoice()
    const gameResult = getResult(choice, opponent)

    setYourChoice(choice)
    setOpponentChoice(opponent)
    setResult(gameResult)
    setIsPlaying(false)

    if (gameResult === 'YOU WON') {
      setScore(prev => prev + 1)
    } else if (gameResult === 'YOU LOSE') {
      setScore(prev => prev - 1)
    }
  }

  const onClickPlayAgain = () => setIsPlaying(true)

  return (
    <AppContainer>
      <Header>
        <h1>Rock Paper Scissors</h1>
        <ScoreContainer>
          <ScoreText>Score</ScoreText>
          <ScoreValue>{score}</ScoreValue>
        </ScoreContainer>
      </Header>

      {isPlaying ? (
        <ChoicesContainer>
          {choicesList.map(choice => (
            <ChoiceButton
              key={choice.id}
              data-testid={`${choice.id.toLowerCase()}Button`}
              onClick={() => onClickChoice(choice)}
            >
              <ChoiceImage src={choice.imageUrl} alt={choice.id} />
            </ChoiceButton>
          ))}
        </ChoicesContainer>
      ) : (
        <ResultsContainer>
          <ResultCard>
            <ResultText>You</ResultText>
            <ChoiceImage src={yourChoice.imageUrl} alt="your choice" />
          </ResultCard>
          <ResultCard>
            <ResultText>Opponent</ResultText>
            <ChoiceImage src={opponentChoice.imageUrl} alt="opponent choice" />
          </ResultCard>
        </ResultsContainer>
      )}

      {!isPlaying && (
        <>
          <ResultText>{result}</ResultText>
          <PlayAgainButton onClick={onClickPlayAgain}>
            PLAY AGAIN
          </PlayAgainButton>
        </>
      )}

      <Popup
        modal
        trigger={<RulesButton type="button">Rules</RulesButton>}
        className="popup-content"
      >
        {close => (
          <PopupContainer>
            <button type="button" onClick={close}>
              <RiCloseLine />
            </button>
            <RulesImage
              src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
              alt="rules"
            />
          </PopupContainer>
        )}
      </Popup>
    </AppContainer>
  )
}

export default RockPaperSisscor
