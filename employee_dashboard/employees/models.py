from django.db import models

class Employee(models.Model):
    STATUS_CHOICES = (
        ("active", "Activate"),
        ("inactive", "Inactive"),
    )

    name = models.CharField(max_length=100)
    department = models.CharField(max_length=50)
    role = models.CharField(max_length=50)
    joining_date = models.DateField()
    status = models.CharField(max_length=10, choices=STATUS_CHOICES)
    performance_score = models.PositiveBigIntegerField(default=50)
    is_archived = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name