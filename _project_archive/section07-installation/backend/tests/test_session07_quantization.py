import unittest
import cv2
import numpy as np
from sections.session07_quantization import quantize_image


class QuantizationTests(unittest.TestCase):
    def test_instructor_lab_array(self):
        values = np.array([[0, 50, 100, 150, 200, 255]])
        for bits, expected in [(2, [0, 0, 85, 85, 170, 255]),
                               (1, [0, 0, 0, 0, 0, 255])]:
            bins = np.linspace(0, values.max(), 2 ** bits)
            result = np.vectorize(bins.tolist().__getitem__)(np.digitize(values, bins) - 1).astype(int)
            np.testing.assert_array_equal(result[0], expected)

    def test_color_quantization(self):
        bgr = np.array([[[0, 100, 255], [50, 150, 200]]], dtype=np.uint8)
        result = quantize_image(bgr, 3)
        self.assertEqual(result.shape, bgr.shape)
        self.assertEqual(result.dtype, np.uint8)
        rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
        bins = np.linspace(0, rgb.max(), 8)
        expected = np.vectorize(bins.tolist().__getitem__)(np.digitize(rgb, bins) - 1).astype(int)
        np.testing.assert_array_equal(cv2.cvtColor(result, cv2.COLOR_BGR2RGB), expected)

    def test_invalid_bits(self):
        with self.assertRaises(ValueError):
            quantize_image(np.zeros((2, 2, 3), dtype=np.uint8), 6)


if __name__ == '__main__':
    unittest.main()
