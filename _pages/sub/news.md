<span class='anchor' id='-news'></span>

# 📰 News & Updates

{% assign news_by_date = site.data.news | group_by: "date" | sort: "name" | reverse %}
{% assign latest_news = "" | split: "" %}
{% for group in news_by_date limit: 5 %}
  {% assign latest_news = latest_news | concat: group.items %}
{% endfor %}
{% assign visible_news = latest_news | slice: 0, 5 %}
{% assign permanent_news = site.data.news | where: "permanent", true | first %}
{% if permanent_news %}
  {% unless visible_news contains permanent_news %}
    {% assign visible_news = visible_news | slice: 0, 4 | push: permanent_news %}
  {% endunless %}
{% endif %}
{% for item in visible_news %}
- **{{ item.date | replace: "-", "." }} · {{ item.title }}** — {{ item.text }}
{% endfor %}
