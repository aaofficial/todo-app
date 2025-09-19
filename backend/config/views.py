from django.http import JsonResponse

def Hello(request):
    data = {
        'message': 'Success',
        'status': 'ok',
        'data': {
            'example': 'This is a JSON response'
        }
    }
    return JsonResponse(data, status=200)