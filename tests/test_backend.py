"""Exercise the Flask entry point without talking to upstream services."""

import unittest
from unittest.mock import Mock, patch

import requests

from run import app
import trash


class TrashAPITests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    @patch('trash.requests.get')
    def test_known_name_uses_bundled_data(self, get):
        result = self.client.get('/trash', query_string={'name': '碎陶瓷是什么垃圾？'})
        self.assertEqual(result.status_code, 200)
        self.assertEqual(result.json['status'], 1)
        self.assertIn('干垃圾', result.json['content'])
        get.assert_not_called()

    @patch('trash.requests.get')
    def test_empty_and_oversized_input_do_not_call_upstream(self, get):
        self.assertEqual(self.client.get('/trash').json['status'], 0)
        result = self.client.get('/trash', query_string={'name': '陶' * 201})
        self.assertEqual(result.status_code, 400)
        self.assertEqual(result.json['status'], 0)
        get.assert_not_called()

    @patch('trash.requests.get')
    def test_valid_upstream_json(self, get):
        get.return_value = Mock(status_code=200)
        get.return_value.json.return_value = {
            'kw_list': ['未收录测试物品'],
            'kw_arr': [{'TypeKey': '干垃圾'}],
        }
        result = self.client.get('/trash', query_string={'name': '未收录测试物品'})
        self.assertEqual(result.json['status'], 1)
        self.assertIn('干垃圾', result.json['content'])
        get.assert_called_once_with(
            trash.SEARCH_URL,
            params={'a': 'GET_KEYWORDS', 'kw': '未收录测试物品'},
            timeout=(2, 2),
            allow_redirects=False,
        )

    @patch('trash.requests.get')
    def test_upstream_timeout_invalid_json_and_redirect_fall_back(self, get):
        for response in (
            requests.Timeout(),
            Mock(status_code=200, **{'json.side_effect': ValueError('invalid JSON')}),
            Mock(status_code=200, **{'json.return_value': {'kw_list': [None], 'kw_arr': [{}]}}),
            Mock(status_code=302),
        ):
            with self.subTest(response=response):
                get.reset_mock(side_effect=True, return_value=True)
                if isinstance(response, Exception):
                    get.side_effect = response
                else:
                    get.return_value = response
                result = self.client.get('/trash', query_string={'name': '陶瓷'})
                self.assertEqual(result.status_code, 200)
                self.assertEqual(result.json['status'], 0)
                self.assertIsInstance(result.json['content'], str)
                self.assertIn('碎陶瓷', result.json['content'])
                if isinstance(response, Mock) and response.status_code == 302:
                    response.json.assert_not_called()
