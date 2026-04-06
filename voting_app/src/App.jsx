import React, { useState } from "react";

export default function App() {

  // vote counts
  const [votes, setVotes] = useState({
    A: 0,
    B: 0,
    C: 0
  });

  // voting function
  function vote(candidate) {
    setVotes({
      ...votes,
      [candidate]: votes[candidate] + 1
    });

  // function winner(){
  //   let max=0;
  //   let win = -1;
  //   for(let i=0;i<3;i++){
  //      if (votes[i] > max){
  //       max = votes[i]
  //       win=i
  //      } 
  //   }
  // }

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h2>Voting Application</h2>

      <h3>Candidate A : {votes.A}</h3>
      <button onClick={() => vote("A")}>Vote A</button>

      <h3>Candidate B : {votes.B}</h3>
      <button onClick={() => vote("B")}>Vote B</button>

      <h3>Candidate C : {votes.C}</h3>
      <button onClick={() => vote("C")}>Vote C</button>
    </div>
  );
}}