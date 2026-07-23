from rest_framework import viewsets
from .models import IPLTeam,Login
from .serializers import IPLSeri
from rest_framework.response import Response
from rest_framework.decorators import api_view

class IPLView(viewsets.ModelViewSet):
    queryset = IPLTeam.objects.all()
    # model file class name
    serializer_class = IPLSeri
    # serializers file class name

@api_view(['POST'])
def login(request):
    email =request.data.get('email')
    password = request.data.get('password')

    print(email)
    print(password)


    user = Login.objects.filter(
        email = email,
        password=password
    ).first()

    print(user)

    if user:
        return Response({
            'status':True,
            'message':'login success'
        })
    return Response({
        'status': False,
        'message':'invalid credentials'
    })
