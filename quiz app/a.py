import matplotlib.pyplot as plt # type: ignore

languages = ['Python', 'Java', 'C++', 'JavaScript']
popularity = [35.6, 25.1, 18.3, 15.7]

plt.bar(languages, popularity, color='skyblue')
for i in range(len(languages)):
    plt.text(i, popularity[i], str(popularity[i]), ha='center', va='bottom')

plt.title("Programming Language Popularity")
plt.xlabel("Languages")
plt.ylabel("Popularity (%)")
plt.show()
