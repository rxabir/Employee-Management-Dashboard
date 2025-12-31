import django_filters
from .models import Employee

class EmployeeFilter(django_filters.FilterSet):
    joining_date = django_filters.DateFromToRangeFilter()

    class Meta:
        model = Employee
        fields = ['department', 'status', 'is_archived']