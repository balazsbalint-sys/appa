import React, { useState } from "react";
import { SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const EMPTY = Array(9).fill(null);
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function getWinner(board) {
  for (const [a,b,c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return board.every(Boolean) ? "draw" : null;
}

export default function App() {
  const [board, setBoard] = useState(EMPTY);
  const [turn, setTurn] = useState("X");
  const [scores, setScores] = useState({ X: 0, O: 0, draw: 0 });
  const result = getWinner(board);

  function play(index) {
    if (board[index] || result) return;
    const next = [...board];
    next[index] = turn;
    const nextResult = getWinner(next);
    setBoard(next);
    if (nextResult) {
      setScores(old => ({ ...old, [nextResult]: old[nextResult] + 1 }));
    } else {
      setTurn(turn === "X" ? "O" : "X");
    }
  }

  function newGame() {
    setBoard(EMPTY);
    setTurn("X");
  }

  function resetScores() {
    setScores({ X: 0, O: 0, draw: 0 });
    newGame();
  }

  const status = result === "draw" ? "Döntetlen!" : result ? `A ${result} játékos nyert!` : `Következik: ${turn}`;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#101827" />
      <View style={styles.container}>
        <Text style={styles.eyebrow}>KÉT JÁTÉKOS • EGY TELEFON</Text>
        <Text style={styles.title}>Amőba</Text>
        <Text style={styles.subtitle}>Gondolkodj előre, és szerezz három jelet egy sorba!</Text>

        <View style={styles.scoreRow}>
          <View style={styles.scoreCard}><Text style={styles.scoreLabel}>X játékos</Text><Text style={styles.score}>{scores.X}</Text></View>
          <View style={styles.scoreCard}><Text style={styles.scoreLabel}>Döntetlen</Text><Text style={styles.score}>{scores.draw}</Text></View>
          <View style={styles.scoreCard}><Text style={styles.scoreLabel}>O játékos</Text><Text style={styles.score}>{scores.O}</Text></View>
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.status}>{status}</Text>
        </View>

        <View style={styles.board}>
          {board.map((value, index) => (
            <TouchableOpacity
              key={index}
              accessibilityRole="button"
              accessibilityLabel={`Mező ${index + 1}: ${value || "üres"}`}
              activeOpacity={0.75}
              onPress={() => play(index)}
              style={[styles.cell, index % 3 !== 2 && styles.cellRight, index < 6 && styles.cellBottom]}
            >
              <Text style={[styles.cellText, value === "X" ? styles.x : styles.o]}>{value || ""}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity accessibilityRole="button" style={styles.primaryButton} onPress={newGame}>
          <Text style={styles.primaryButtonText}>Új játék</Text>
        </TouchableOpacity>
        <TouchableOpacity accessibilityRole="button" style={styles.secondaryButton} onPress={resetScores}>
          <Text style={styles.secondaryButtonText}>Pontszámok törlése</Text>
        </TouchableOpacity>
        <Text style={styles.footer}>Játsszatok felváltva, ugyanazon a készüléken.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#101827" },
  container: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 22, paddingVertical: 18 },
  eyebrow: { color: "#94A3B8", fontSize: 11, fontWeight: "700", letterSpacing: 2, marginBottom: 8 },
  title: { color: "#F8FAFC", fontSize: 38, fontWeight: "800" },
  subtitle: { color: "#AAB7C8", fontSize: 14, textAlign: "center", marginTop: 7, marginBottom: 22 },
  scoreRow: { width: "100%", flexDirection: "row", gap: 9, marginBottom: 18 },
  scoreCard: { flex: 1, backgroundColor: "#1D2A3D", borderRadius: 14, paddingVertical: 12, alignItems: "center" },
  scoreLabel: { color: "#AAB7C8", fontSize: 11, fontWeight: "600" },
  score: { color: "#F8FAFC", fontSize: 24, fontWeight: "800", marginTop: 3 },
  statusCard: { width: "100%", backgroundColor: "#24344B", borderRadius: 12, padding: 13, alignItems: "center", marginBottom: 15 },
  status: { color: "#F8FAFC", fontSize: 16, fontWeight: "700" },
  board: { width: "100%", aspectRatio: 1, flexDirection: "row", flexWrap: "wrap", backgroundColor: "#334155", borderRadius: 18, overflow: "hidden", padding: 5 },
  cell: { width: "33.3333%", height: "33.3333%", backgroundColor: "#1D2A3D", alignItems: "center", justifyContent: "center" },
  cellRight: { borderRightWidth: 5, borderRightColor: "#101827" },
  cellBottom: { borderBottomWidth: 5, borderBottomColor: "#101827" },
  cellText: { fontSize: 48, fontWeight: "800" },
  x: { color: "#60A5FA" },
  o: { color: "#FBBF24" },
  primaryButton: { width: "100%", minHeight: 50, backgroundColor: "#3B82F6", borderRadius: 13, alignItems: "center", justifyContent: "center", marginTop: 20 },
  primaryButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },
  secondaryButton: { width: "100%", minHeight: 46, borderWidth: 1, borderColor: "#52647D", borderRadius: 13, alignItems: "center", justifyContent: "center", marginTop: 9 },
  secondaryButtonText: { color: "#CBD5E1", fontSize: 14, fontWeight: "700" },
  footer: { color: "#7F8DA3", fontSize: 11, textAlign: "center", marginTop: 16 }
});
