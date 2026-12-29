import json
import unittest
from pathlib import Path

from xiao_liu_ren import XiaoLiuRen


class TimeDivinationNineGridTests(unittest.TestCase):
    def setUp(self):
        self.diviner = XiaoLiuRen()

    def test_three_number_mapping_matches_original_hand_diagram(self):
        expected = ["大安", "留連", "速喜", "赤口", "小吉", "空亡", "病符", "桃花", "天德"]
        for position, name in enumerate(expected, start=1):
            with self.subTest(position=position):
                result = self.diviner.divine(position, 1, 1)
                self.assertEqual(result["結論"]["卦名"], name)

    def test_public_grid_mapping_matches_nine_grid(self):
        expected = ["大安", "留連", "速喜", "赤口", "小吉", "空亡", "病符", "桃花", "天德"]
        self.assertEqual([self.diviner.GRID[i]["name"] for i in range(1, 10)], expected)

    def test_packaged_data_matches_shared_source(self):
        package_data_path = Path(__file__).resolve().parents[1] / "xiao_liu_ren" / "data.json"
        shared_data_path = Path(__file__).resolve().parents[2] / "shared" / "data.json"
        with package_data_path.open(encoding="utf-8") as package_file:
            package_data = json.load(package_file)
        with shared_data_path.open(encoding="utf-8") as shared_file:
            shared_data = json.load(shared_file)
        self.assertEqual(package_data, shared_data)

    def test_nine_grid_wraparound(self):
        result = self.diviner.divine_by_time(9, 10, 11)
        self.assertEqual(result["結論"]["卦名"], "大安")
        self.assertEqual(result["steps"], {"起點": "天德", "中點": "天德"})

    def test_nine_grid_month_day_hour_boundaries(self):
        result = self.diviner.divine_by_time(12, 30, 12)
        self.assertEqual(result["結論"]["卦名"], "病符")
        self.assertEqual(result["steps"], {"起點": "速喜", "中點": "小吉"})

    def test_first_position(self):
        result = self.diviner.divine_by_time(1, 1, 1)
        self.assertEqual(result["結論"]["卦名"], "大安")
        self.assertEqual(result["steps"], {"起點": "大安", "中點": "大安"})


if __name__ == "__main__":
    unittest.main()
