.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1821 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1821 demo
grafico:
	./bin/ara1821 grafico assets/grafico.svg
serve:
	./bin/ara1821 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1821 grafico /tmp/ara1821-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1821-grafico-check.svg
	./bin/ara1821 demo > /dev/null
	./bin/ara1821 plan exemplo/camping.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
