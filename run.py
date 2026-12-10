from flask import Flask, jsonify, request

import trash

app = Flask(__name__)


@app.get('/trash')
def what_trash():
    name = request.args.get('name', '')
    if len(name) > 200:
        response = jsonify(status=0, content='请输入不超过 200 个字符的垃圾名称')
        response.status_code = 400
    else:
        result = trash.trash(name)
        response = jsonify(status=int('属于' in result), content=result)

    response.headers['Access-Control-Allow-Origin'] = '*'
    return response


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=1028)
