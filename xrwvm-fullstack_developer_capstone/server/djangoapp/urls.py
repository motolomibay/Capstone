from django.urls import path
from . import views

app_name = 'djangoapp'

urlpatterns = [
    # User management
    path(route='login', view=views.login_user, name='login'),
    path(route='logout', view=views.logout_user, name='logout'),
    path(route='register', view=views.registration, name='register'),

    # Car inventory
    path(route='get_cars', view=views.get_cars, name='getcars'),

    # Dealer endpoints
    path(
        route='get_dealers',
        view=views.get_dealerships,
        name='get_dealers'
    ),
    path(
        route='get_dealers/<str:state>',
        view=views.get_dealerships,
        name='get_dealers_by_state'
    ),
    path(
        route='get_dealer/<int:dealer_id>',
        view=views.get_dealer_details,
        name='get_dealer_details'
    ),

    # Review endpoints
    path(
        route='reviews/dealer/<int:dealer_id>',
        view=views.get_dealer_reviews,
        name='get_reviews'
    ),
    path(route='add_review', view=views.add_review, name='add_review'),
]
