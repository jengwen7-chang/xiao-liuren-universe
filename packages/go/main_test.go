package main

import "testing"

func TestDivineMatchesOriginalNineGridMapping(t *testing.T) {
	want := []string{"大安", "留連", "速喜", "赤口", "小吉", "空亡", "病符", "桃花", "天德"}
	for position, expected := range want {
		t.Run(expected, func(t *testing.T) {
			result := divine(position+1, 1, 1)
			conclusion, ok := result["結論"].(map[string]string)
			if !ok {
				t.Fatalf("unexpected conclusion type: %T", result["結論"])
			}
			if got := conclusion["卦名"]; got != expected {
				t.Fatalf("position %d: 卦名 = %q, want %q", position+1, got, expected)
			}
		})
	}
}

func TestDivineByTimeUsesNineGrid(t *testing.T) {
	tests := []struct {
		name  string
		month int
		day   int
		hour  int
		want  string
	}{
		{name: "wraparound", month: 9, day: 10, hour: 11, want: "大安"},
		{name: "month-day-hour boundaries", month: 12, day: 30, hour: 12, want: "病符"},
		{name: "first position", month: 1, day: 1, hour: 1, want: "大安"},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := divineByTime(tt.month, tt.day, tt.hour)
			conclusion, ok := result["結論"].(map[string]string)
			if !ok {
				t.Fatalf("unexpected conclusion type: %T", result["結論"])
			}
			if got := conclusion["卦名"]; got != tt.want {
				t.Fatalf("卦名 = %q, want %q", got, tt.want)
			}
		})
	}
}
