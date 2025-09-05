import styled from 'styled-components'

export const AppContainer = styled.div`
  background-color: #223a5f;
  min-height: 100vh;
  padding: 20px;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: 'Bree Serif';
`

export const Header = styled.div`
  width: 100%;
  border: 2px solid #ffffff;
  border-radius: 8px;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const ScoreContainer = styled.div`
  background-color: #ffffff;
  border-radius: 8px;
  padding: 10px 20px;
  text-align: center;
`

export const ScoreText = styled.p`
  margin: 0;
  font-family: 'Bree Serif';
  color: #223a5f;
`

export const ScoreValue = styled.p`
  margin: 0;
  font-size: 24px;
  font-weight: bold;
  font-family: 'Roboto';
  color: #223a5f;
`

export const ChoicesContainer = styled.div`
  margin-top: 40px;
  display: flex;
  justify-content: center;
  gap: 20px;
`

export const ChoiceButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
`

export const ChoiceImage = styled.img`
  width: 120px;
  height: 120px;
`

export const ResultsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-top: 40px;
`

export const ResultCard = styled.div`
  text-align: center;
`

export const ResultText = styled.p`
  font-size: 20px;
  font-weight: bold;
  margin-top: 10px;
`

export const PlayAgainButton = styled.button`
  margin-top: 20px;
  background-color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  color: #223a5f;
  cursor: pointer;
  font-weight: bold;
`

export const RulesButton = styled.button`
  margin-top: 40px;
  background-color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  color: #223a5f;
  cursor: pointer;
  font-weight: bold;
`

export const PopupContainer = styled.div`
  background-color: #ffffff;
  padding: 20px;
  text-align: center;
`

export const RulesImage = styled.img`
  width: 100%;
  max-width: 400px;
`
