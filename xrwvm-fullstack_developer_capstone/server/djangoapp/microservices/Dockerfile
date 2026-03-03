FROM python:3.12.0-slim-bookworm

WORKDIR /app

RUN pip install Flask nltk

COPY sentiment_analyzer.py .

RUN python -c "import nltk; nltk.download('vader_lexicon')"

EXPOSE 5000

CMD ["python", "sentiment_analyzer.py"]
