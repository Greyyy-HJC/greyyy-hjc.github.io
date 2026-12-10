<span class='anchor' id='-news'></span>

# 📰 News & Updates

{% assign news_by_date = site.data.news | group_by: "date" | sort: "name" | reverse %}
{% assign latest_news = "" | split: "" %}
{% for group in news_by_date limit: 4 %}
  {% assign latest_news = latest_news | concat: group.items %}
{% endfor %}
{% for item in latest_news limit: 4 %}
- **{{ item.date | replace: "-", "." }} · {{ item.title }}** — {{ item.text }}
{% endfor %}
