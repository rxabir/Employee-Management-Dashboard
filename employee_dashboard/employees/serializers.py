from rest_framework import serializers
from .models import Employee
from datetime import date

class EmployeeSerializer(serializers.ModelSerializer):
    def validate_joining_date(self, value):
        if value > date.today():
            raise serializers.ValidationError("Joining date cannot be in the future.")
        return value

    class Meta:
        model = Employee
        fields = "__all__"